require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const morgan = require("morgan");
const path = require("path");
const RestaurantState = require("./src/stateModel");
const { createDefaultState } = require("./src/defaultState");

const PORT = Number(process.env.PORT || 5000);
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/intellidine_ai";
const FRONTEND_URL = process.env.FRONTEND_URL || "*";

const app = express();

/* ------------------------------------------------------------------ */
/*  Middleware                                                        */
/* ------------------------------------------------------------------ */
app.use(
  cors({
    origin: FRONTEND_URL === "*" ? true : [FRONTEND_URL],
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

// Serve static frontend files from the project root (parent of /backend)
app.use(express.static(path.join(__dirname, "..")));

/* ------------------------------------------------------------------ */
/*  Legacy state-sync endpoints (used by the frontend data.js layer)  */
/* ------------------------------------------------------------------ */
function sanitizeIncomingState(payload) {
  const next = payload && typeof payload === "object" ? { ...payload } : {};
  delete next.currentSession;
  delete next._id;
  delete next.__v;
  return next;
}

async function getStateDocument() {
  let doc = await RestaurantState.findOne({ key: "primary" });
  if (!doc) {
    doc = await RestaurantState.create({
      key: "primary",
      state: createDefaultState(),
    });
  }
  return doc;
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "intellidine-api",
    mongo:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/state", async (req, res, next) => {
  try {
    const doc = await getStateDocument();
    res.json(doc.state);
  } catch (error) {
    next(error);
  }
});

app.put("/api/state", async (req, res, next) => {
  try {
    const nextState = sanitizeIncomingState(req.body.state || req.body);
    const doc = await RestaurantState.findOneAndUpdate(
      { key: "primary" },
      { key: "primary", state: nextState },
      { new: true, upsert: true }
    );
    res.json(doc.state);
  } catch (error) {
    next(error);
  }
});

app.post("/api/reset", async (req, res, next) => {
  try {
    const doc = await RestaurantState.findOneAndUpdate(
      { key: "primary" },
      { key: "primary", state: createDefaultState() },
      { new: true, upsert: true }
    );
    res.json(doc.state);
  } catch (error) {
    next(error);
  }
});

/* ------------------------------------------------------------------ */
/*  RESTful API routes (controllers — for future / extended use)      */
/* ------------------------------------------------------------------ */
try {
  const routes = require("./routes");
  app.use("/api", routes);
} catch (err) {
  console.warn("REST routes not loaded (non-critical):", err.message);
}

/* ------------------------------------------------------------------ */
/*  Error handling                                                    */
/* ------------------------------------------------------------------ */
app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(500)
    .json({ error: "Internal Server Error", message: err.message });
});

/* ------------------------------------------------------------------ */
/*  Multi-page fallback (NOT SPA — only serve real HTML files)        */
/* ------------------------------------------------------------------ */
const FRONTEND_ROOT = path.join(__dirname, "..");
const VALID_PAGES = [
  "index.html",
  "login.html",
  "customer/menu.html",
  "customer/checkout.html",
  "waiter/dashboard.html",
  "kitchen/dashboard.html",
  "manager/dashboard.html",
];

app.get("*", (req, res) => {
  // Strip leading slash and check if the requested path is a known page
  const requested = req.path.replace(/^\//, "") || "index.html";
  if (VALID_PAGES.includes(requested)) {
    return res.sendFile(path.join(FRONTEND_ROOT, requested));
  }
  // Default to index.html for the root
  res.sendFile(path.join(FRONTEND_ROOT, "index.html"));
});

/* ------------------------------------------------------------------ */
/*  Start                                                             */
/* ------------------------------------------------------------------ */
async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✓ Connected to MongoDB");
    await getStateDocument();
    app.listen(PORT, () => {
      console.log(`✓ IntelliDine API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start backend:", error.message);
    process.exit(1);
  }
}

start();