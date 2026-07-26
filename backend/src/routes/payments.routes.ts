import { Router } from "express";
import { generateBill, refundPayment, getInvoice } from "../controllers/payments.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.use(requireAuth, requireRole("CASHIER", "MANAGER", "OWNER"));
router.post("/bill", asyncHandler(generateBill));
router.post("/refund", asyncHandler(refundPayment));
router.get("/invoice/:orderId", asyncHandler(getInvoice));

export default router;
