import { Response } from "express";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { getBusinessAdvisorReport } from "../services/ai.service";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function getOverview(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const since = startOfToday();

  const [ordersToday, revenueAgg, activeTables, totalTables, pendingReservations] = await Promise.all([
    prisma.order.count({ where: { restaurantId, createdAt: { gte: since } } }),
    prisma.order.aggregate({
      where: { restaurantId, createdAt: { gte: since }, paymentStatus: "PAID" },
      _sum: { total: true },
    }),
    prisma.restaurantTable.count({ where: { restaurantId, status: "OCCUPIED" } }),
    prisma.restaurantTable.count({ where: { restaurantId } }),
    prisma.reservation.count({ where: { restaurantId, status: "PENDING" } }),
  ]);

  res.json({
    ordersToday,
    revenueToday: revenueAgg._sum.total ?? 0,
    activeTables,
    totalTables,
    pendingReservations,
  });
}

export async function getTopDishes(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const grouped = await prisma.orderItem.groupBy({
    by: ["menuItemId"],
    where: { order: { restaurantId } },
    _sum: { quantity: true },
    orderBy: { _sum: { quantity: "desc" } },
    take: 10,
  });

  const menuItems = await prisma.menuItem.findMany({ where: { id: { in: grouped.map((g) => g.menuItemId) } } });
  const topDishes = grouped.map((g) => ({
    menuItem: menuItems.find((m) => m.id === g.menuItemId),
    unitsSold: g._sum.quantity ?? 0,
  }));

  res.json(topDishes);
}

export async function getPeakHours(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const orders = await prisma.order.findMany({ where: { restaurantId }, select: { createdAt: true } });

  const buckets = new Array(24).fill(0);
  orders.forEach((o) => buckets[o.createdAt.getHours()]++);

  res.json(buckets.map((count, hour) => ({ hour, count })));
}

export async function getRevenueTrend(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const since = new Date();
  since.setDate(since.getDate() - 13);

  const orders = await prisma.order.findMany({
    where: { restaurantId, createdAt: { gte: since }, paymentStatus: "PAID" },
    select: { createdAt: true, total: true },
  });

  const byDay = new Map<string, number>();
  orders.forEach((o) => {
    const key = o.createdAt.toISOString().slice(0, 10);
    byDay.set(key, (byDay.get(key) ?? 0) + o.total);
  });

  const trend = Array.from(byDay.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, revenue]) => ({ date, revenue: Math.round(revenue * 100) / 100 }));

  res.json(trend);
}

/** AI Business Advisor endpoint — synthesizes the above stats into a short actionable report. */
export async function getBusinessInsights(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const since = startOfToday();

  const [ordersToday, revenueAgg, topItems, ingredients, orders] = await Promise.all([
    prisma.order.count({ where: { restaurantId, createdAt: { gte: since } } }),
    prisma.order.aggregate({ where: { restaurantId, createdAt: { gte: since } }, _sum: { total: true } }),
    prisma.orderItem.groupBy({
      by: ["menuItemId"],
      where: { order: { restaurantId } },
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 3,
    }),
    prisma.ingredient.findMany({ where: { restaurantId } }),
    prisma.order.findMany({ where: { restaurantId }, select: { createdAt: true } }),
  ]);

  const menuItems = await prisma.menuItem.findMany({ where: { id: { in: topItems.map((t) => t.menuItemId) } } });
  const topDishes = topItems.map((t) => ({
    name: menuItems.find((m) => m.id === t.menuItemId)?.name ?? "Unknown",
    count: t._sum.quantity ?? 0,
  }));

  const hourCounts = new Array(24).fill(0);
  orders.forEach((o) => hourCounts[o.createdAt.getHours()]++);
  const peakHour = `${hourCounts.indexOf(Math.max(...hourCounts))}:00`;

  const lowStock = ingredients
    .filter((i) => i.currentStock <= i.reorderLevel)
    .map((i) => ({ name: i.name, currentStock: i.currentStock, unit: i.unit }));

  const result = await getBusinessAdvisorReport({
    revenueToday: revenueAgg._sum.total ?? 0,
    ordersToday,
    topDishes,
    lowStock,
    peakHour,
  });

  res.json(result);
}
