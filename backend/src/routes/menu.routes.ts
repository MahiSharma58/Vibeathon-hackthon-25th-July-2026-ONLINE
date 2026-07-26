import { Router } from "express";
import {
  listMenu,
  createMenuItem,
  updateMenuItem,
  toggleAvailability,
  deleteMenuItem,
  createCategory,
} from "../controllers/menu.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Public: customer QR menu
router.get("/:restaurantId", asyncHandler(listMenu));

// Manager/Owner manage menu
router.post("/categories", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(createCategory));
router.post("/items", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(createMenuItem));
router.patch("/items/:id", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(updateMenuItem));
router.patch(
  "/items/:id/availability",
  requireAuth,
  requireRole("MANAGER", "OWNER", "CHEF"),
  asyncHandler(toggleAvailability)
);
router.delete("/items/:id", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(deleteMenuItem));

export default router;
