import { Router } from "express";
import { getKitchenQueue, getIngredientAlerts } from "../controllers/kitchen.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/queue", requireAuth, requireRole("CHEF", "MANAGER", "OWNER"), asyncHandler(getKitchenQueue));
router.get(
  "/ingredient-alerts",
  requireAuth,
  requireRole("CHEF", "MANAGER", "OWNER"),
  asyncHandler(getIngredientAlerts)
);

export default router;
