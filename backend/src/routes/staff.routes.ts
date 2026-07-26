import { Router } from "express";
import { listStaff, inviteStaff, getWaiterPerformance } from "../controllers/staff.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.use(requireAuth, requireRole("MANAGER", "OWNER"));
router.get("/", asyncHandler(listStaff));
router.post("/invite", asyncHandler(inviteStaff));
router.get("/waiter-performance", asyncHandler(getWaiterPerformance));

export default router;
