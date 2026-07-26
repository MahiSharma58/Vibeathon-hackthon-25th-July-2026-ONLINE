import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";

export async function listRestaurants(_req: AuthedRequest, res: Response) {
  const restaurants = await prisma.restaurant.findMany({
    include: { _count: { select: { users: true, orders: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(restaurants);
}

const createRestaurantSchema = z.object({
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  gstPercent: z.number().default(5),
});

export async function createRestaurant(req: AuthedRequest, res: Response) {
  const data = createRestaurantSchema.parse(req.body);
  const restaurant = await prisma.restaurant.create({ data });
  res.status(201).json(restaurant);
}

/** Platform-wide analytics across all restaurants (super admin view). */
export async function getPlatformAnalytics(_req: AuthedRequest, res: Response) {
  const [restaurantCount, userCount, orderCount, revenueAgg] = await Promise.all([
    prisma.restaurant.count(),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.aggregate({ where: { paymentStatus: "PAID" }, _sum: { total: true } }),
  ]);

  res.json({
    restaurantCount,
    userCount,
    orderCount,
    totalRevenue: revenueAgg._sum.total ?? 0,
  });
}
