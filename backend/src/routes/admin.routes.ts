import { Router } from "express";
import { listRestaurants, createRestaurant, getPlatformAnalytics } from "../controllers/admin.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.use(requireAuth, requireRole("SUPER_ADMIN"));
router.get("/restaurants", asyncHandler(listRestaurants));
router.post("/restaurants", asyncHandler(createRestaurant));
router.get("/analytics", asyncHandler(getPlatformAnalytics));

export default router;
