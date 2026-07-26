import { Router } from "express";
import {
  createReservation,
  listReservations,
  updateReservation,
  getQueueStatus,
} from "../controllers/reservations.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.post("/:restaurantId", asyncHandler(createReservation)); // public
router.get("/:restaurantId/queue", asyncHandler(getQueueStatus)); // public
router.get("/", requireAuth, requireRole("WAITER", "MANAGER", "OWNER"), asyncHandler(listReservations));
router.patch(
  "/:id",
  requireAuth,
  requireRole("WAITER", "MANAGER", "OWNER"),
  asyncHandler(updateReservation)
);

export default router;
