import { Response } from "express";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { getKitchenPriority } from "../services/ai.service";

/** Kitchen display board: all pending order items grouped with AI-suggested priority. */
export async function getKitchenQueue(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;

  const items = await prisma.orderItem.findMany({
    where: {
      status: { in: ["PLACED", "ACCEPTED", "PREPARING"] },
      order: { restaurantId, status: { notIn: ["CANCELLED", "BILLED"] } },
    },
    include: { menuItem: true, order: { include: { table: true } } },
    orderBy: { order: { createdAt: "asc" } },
  });

  const forAi = items.map((i) => ({
    id: i.id,
    menuItemName: i.menuItem.name,
    prepTimeMins: i.menuItem.prepTimeMins,
    status: i.status,
    createdAt: i.order.createdAt.toISOString(),
  }));

  const prioritized = await getKitchenPriority(forAi);

  const merged = prioritized.map((p) => {
    const full = items.find((i) => i.id === p.id)!;
    return {
      id: full.id,
      dish: full.menuItem.name,
      tableCode: full.order.table.code,
      quantity: full.quantity,
      notes: full.notes,
      status: full.status,
      prepTimeMins: full.menuItem.prepTimeMins,
      waitedMins: p.waitedMins,
      priorityScore: p.priorityScore,
      orderId: full.order.id,
    };
  });

  res.json(merged);
}

/** Low-ingredient alert surfaced directly on the kitchen board. */
export async function getIngredientAlerts(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const ingredients = await prisma.ingredient.findMany({ where: { restaurantId } });
  const alerts = ingredients.filter((i) => i.currentStock <= i.reorderLevel);
  res.json(alerts);
}
