import { Response } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { AppError } from "../middlewares/error.middleware";

export async function listStaff(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const staff = await prisma.user.findMany({
    where: { restaurantId, role: { not: "CUSTOMER" } },
    select: { id: true, name: true, email: true, role: true, phone: true, createdAt: true },
    orderBy: { name: "asc" },
  });
  res.json(staff);
}

const inviteSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  role: z.enum(["WAITER", "CHEF", "CASHIER", "MANAGER"]),
  tempPassword: z.string().min(6),
});

export async function inviteStaff(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId;
  if (!restaurantId) throw new AppError("No restaurant associated with this user", 400);

  const data = inviteSchema.parse(req.body);
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) throw new AppError("Email already in use", 409);

  const passwordHash = await bcrypt.hash(data.tempPassword, 10);
  const user = await prisma.user.create({
    data: { name: data.name, email: data.email, role: data.role, passwordHash, restaurantId },
  });

  res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
}

/** Waiter performance: orders served + average time from PLACED to SERVED. */
export async function getWaiterPerformance(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;

  const waiters = await prisma.user.findMany({ where: { restaurantId, role: "WAITER" } });
  const performance = await Promise.all(
    waiters.map(async (w) => {
      const orders = await prisma.order.findMany({
        where: { waiterId: w.id, status: { in: ["SERVED", "BILLED"] } },
      });
      const avgMins =
        orders.length > 0
          ? orders.reduce((sum, o) => sum + (o.updatedAt.getTime() - o.createdAt.getTime()) / 60000, 0) /
            orders.length
          : 0;
      return {
        waiterId: w.id,
        name: w.name,
        ordersHandled: orders.length,
        avgServiceMins: Math.round(avgMins * 10) / 10,
      };
    })
  );

  res.json(performance);
}
