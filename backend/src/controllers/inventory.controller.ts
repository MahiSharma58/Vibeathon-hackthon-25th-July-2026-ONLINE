import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { AppError } from "../middlewares/error.middleware";

export async function listIngredients(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const ingredients = await prisma.ingredient.findMany({ where: { restaurantId }, orderBy: { name: "asc" } });
  res.json(ingredients);
}

const createIngredientSchema = z.object({
  name: z.string(),
  unit: z.string(),
  currentStock: z.number().default(0),
  reorderLevel: z.number().default(5),
  avgDailyUsage: z.number().default(0),
});

export async function createIngredient(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId;
  if (!restaurantId) throw new AppError("No restaurant associated with this user", 400);
  const data = createIngredientSchema.parse(req.body);
  const ingredient = await prisma.ingredient.create({ data: { ...data, restaurantId } });
  res.status(201).json(ingredient);
}

const restockSchema = z.object({ changeQty: z.number(), reason: z.string().default("Restock") });

export async function adjustStock(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const { changeQty, reason } = restockSchema.parse(req.body);

  const [ingredient] = await prisma.$transaction([
    prisma.ingredient.update({ where: { id }, data: { currentStock: { increment: changeQty } } }),
    prisma.inventoryLog.create({ data: { ingredientId: id, changeQty, reason } }),
  ]);

  res.json(ingredient);
}

/**
 * Simple linear-projection "AI" prediction: days until stockout given avgDailyUsage,
 * plus tomorrow/next-week/next-month consumption estimate. Swap in a real forecasting
 * model later; this heuristic is transparent and good enough for a hackathon demo.
 */
export async function predictInventory(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const ingredients = await prisma.ingredient.findMany({ where: { restaurantId } });

  const predictions = ingredients.map((ing) => {
    const daysUntilStockout = ing.avgDailyUsage > 0 ? ing.currentStock / ing.avgDailyUsage : Infinity;
    return {
      ingredientId: ing.id,
      name: ing.name,
      unit: ing.unit,
      currentStock: ing.currentStock,
      daysUntilStockout: Number.isFinite(daysUntilStockout) ? Math.round(daysUntilStockout * 10) / 10 : null,
      predictedUsage: {
        tomorrow: Math.round(ing.avgDailyUsage * 10) / 10,
        nextWeek: Math.round(ing.avgDailyUsage * 7 * 10) / 10,
        nextMonth: Math.round(ing.avgDailyUsage * 30 * 10) / 10,
      },
      shouldReorder: ing.currentStock <= ing.reorderLevel,
      suggestedOrderQty: ing.currentStock <= ing.reorderLevel ? Math.max(ing.avgDailyUsage * 14 - ing.currentStock, 0) : 0,
    };
  });

  res.json(predictions);
}

export async function listLowStock(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const ingredients = await prisma.ingredient.findMany({ where: { restaurantId } });
  const lowStock = ingredients.filter((i) => i.currentStock <= i.reorderLevel);
  res.json(lowStock);
}
