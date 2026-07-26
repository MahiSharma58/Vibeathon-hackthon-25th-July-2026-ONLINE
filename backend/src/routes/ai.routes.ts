import { Router } from "express";
import { askAiWaiter } from "../controllers/ai.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Public: used by the customer QR menu chat widget
router.post("/:restaurantId/ask-waiter", asyncHandler(askAiWaiter));

export default router;
