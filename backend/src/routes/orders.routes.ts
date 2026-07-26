import { Router } from "express";
import {
  createOrder,
  listOrders,
  getOrder,
  updateOrderStatus,
  updateOrderItemStatus,
  raiseTableRequest,
} from "../controllers/orders.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Public: customer places order via QR menu
router.post("/:restaurantId/place", asyncHandler(createOrder));
router.post("/:restaurantId/tables/:tableId/request", asyncHandler(raiseTableRequest));

// Staff: view/manage orders
router.get("/", requireAuth, requireRole("WAITER", "CHEF", "CASHIER", "MANAGER", "OWNER"), asyncHandler(listOrders));
router.get("/:id", requireAuth, asyncHandler(getOrder));
router.patch(
  "/:id/status",
  requireAuth,
  requireRole("WAITER", "CHEF", "MANAGER", "OWNER"),
  asyncHandler(updateOrderStatus)
);
router.patch(
  "/items/:itemId/status",
  requireAuth,
  requireRole("CHEF", "MANAGER", "OWNER"),
  asyncHandler(updateOrderItemStatus)
);

export default router;
