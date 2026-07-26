import "dotenv/config";
import express from "express";
import http from "http";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes";
import menuRoutes from "./routes/menu.routes";
import ordersRoutes from "./routes/orders.routes";
import tablesRoutes from "./routes/tables.routes";
import reservationsRoutes from "./routes/reservations.routes";
import kitchenRoutes from "./routes/kitchen.routes";
import inventoryRoutes from "./routes/inventory.routes";
import analyticsRoutes from "./routes/analytics.routes";
import staffRoutes from "./routes/staff.routes";
import aiRoutes from "./routes/ai.routes";
import paymentsRoutes from "./routes/payments.routes";
import adminRoutes from "./routes/admin.routes";

import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { initSocket } from "./utils/socket";
import { logger } from "./utils/logger";

const app = express();
const server = http.createServer(app);

app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// Global rate limit; tighten further per-route (e.g. auth) if abuse is seen.
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 500,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/health", (_req, res) => res.json({ status: "ok", service: "intellidine-backend" }));

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/tables", tablesRoutes);
app.use("/api/reservations", reservationsRoutes);
app.use("/api/kitchen", kitchenRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

initSocket(server);

const PORT = Number(process.env.PORT) || 4000;
server.listen(PORT, () => {
  logger.info(`IntelliDine backend listening on port ${PORT}`);
});
