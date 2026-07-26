import { Router } from "express";
import {
  listIngredients,
  createIngredient,
  adjustStock,
  predictInventory,
  listLowStock,
} from "../controllers/inventory.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/", requireAuth, requireRole("MANAGER", "OWNER", "CHEF"), asyncHandler(listIngredients));
router.post("/", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(createIngredient));
router.post("/:id/adjust", requireAuth, requireRole("MANAGER", "OWNER", "CHEF"), asyncHandler(adjustStock));
router.get("/predict", requireAuth, requireRole("MANAGER", "OWNER"), asyncHandler(predictInventory));
router.get("/low-stock", requireAuth, requireRole("MANAGER", "OWNER", "CHEF"), asyncHandler(listLowStock));

export default router;
