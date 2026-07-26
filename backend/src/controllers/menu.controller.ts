import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { AppError } from "../middlewares/error.middleware";

export async function listMenu(req: AuthedRequest, res: Response) {
  const { restaurantId } = req.params;
  const categories = await prisma.category.findMany({
    where: { restaurantId },
    orderBy: { sortOrder: "asc" },
    include: {
      menuItems: { orderBy: { popularityScore: "desc" } },
    },
  });
  res.json({ categories });
}

const menuItemSchema = z.object({
  categoryId: z.string(),
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  imageUrl: z.string().optional(),
  isVeg: z.boolean().default(true),
  spiceLevel: z.number().min(1).max(5).default(1),
  calories: z.number().optional(),
  allergens: z.array(z.string()).default([]),
  prepTimeMins: z.number().default(15),
});

export async function createMenuItem(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId;
  if (!restaurantId) throw new AppError("No restaurant associated with this user", 400);

  const data = menuItemSchema.parse(req.body);
  const item = await prisma.menuItem.create({ data: { ...data, restaurantId } });
  res.status(201).json(item);
}

export async function updateMenuItem(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const data = menuItemSchema.partial().parse(req.body);
  const item = await prisma.menuItem.update({ where: { id }, data });
  res.json(item);
}

export async function toggleAvailability(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const existing = await prisma.menuItem.findUniqueOrThrow({ where: { id } });
  const item = await prisma.menuItem.update({
    where: { id },
    data: { isAvailable: !existing.isAvailable },
  });
  res.json(item);
}

export async function deleteMenuItem(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  await prisma.menuItem.delete({ where: { id } });
  res.status(204).send();
}

export async function createCategory(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId;
  if (!restaurantId) throw new AppError("No restaurant associated with this user", 400);
  const { name, sortOrder } = z.object({ name: z.string(), sortOrder: z.number().optional() }).parse(req.body);
  const category = await prisma.category.create({ data: { name, sortOrder: sortOrder ?? 0, restaurantId } });
  res.status(201).json(category);
}
