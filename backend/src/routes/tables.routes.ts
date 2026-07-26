import { Router } from "express";
import {
  listTables,
  createTable,
  updateTableStatus,
  resolveByQrToken,
  listPublicTables,
  resolveRestaurantBySlug,
} from "../controllers/tables.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/qr/:qrToken", asyncHandler(resolveByQrToken)); // public
router.get("/slug/:slug", asyncHandler(resolveRestaurantBySlug)); // public
router.get("/by-restaurant/:restaurantId", asyncHandler(listPublicTables)); // public
router.get("/", requireAuth, asyncHandler(listTables));
router.post("/", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(createTable));
router.patch(
  "/:id/status",
  requireAuth,
  requireRole("WAITER", "MANAGER", "OWNER"),
  asyncHandler(updateTableStatus)
);

export default router;
