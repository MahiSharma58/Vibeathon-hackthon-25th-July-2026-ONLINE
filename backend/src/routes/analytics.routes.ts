import { Router } from "express";
import {
  getOverview,
  getTopDishes,
  getPeakHours,
  getRevenueTrend,
  getBusinessInsights,
} from "../controllers/analytics.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.use(requireAuth, requireRole("MANAGER", "OWNER"));
router.get("/overview", asyncHandler(getOverview));
router.get("/top-dishes", asyncHandler(getTopDishes));
router.get("/peak-hours", asyncHandler(getPeakHours));
router.get("/revenue-trend", asyncHandler(getRevenueTrend));
router.get("/ai-insights", asyncHandler(getBusinessInsights));

export default router;
