import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { AppError } from "../middlewares/error.middleware";

export async function listTables(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const tables = await prisma.restaurantTable.findMany({
    where: { restaurantId },
    orderBy: { code: "asc" },
    include: { orders: { where: { status: { notIn: ["BILLED", "CANCELLED"] } } } },
  });
  res.json(tables);
}

const createTableSchema = z.object({ code: z.string(), capacity: z.number().min(1).default(4) });

export async function createTable(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId;
  if (!restaurantId) throw new AppError("No restaurant associated with this user", 400);
  const data = createTableSchema.parse(req.body);
  const table = await prisma.restaurantTable.create({ data: { ...data, restaurantId } });
  // qrToken is auto-generated; the frontend builds a URL like /menu/{restaurantId}?table={qrToken}
  res.status(201).json(table);
}

const updateStatusSchema = z.object({ status: z.enum(["AVAILABLE", "OCCUPIED", "RESERVED", "NEEDS_CLEANING"]) });

export async function updateTableStatus(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const { status } = updateStatusSchema.parse(req.body);
  const table = await prisma.restaurantTable.update({ where: { id }, data: { status } });
  res.json(table);
}

/** Public: resolve a restaurant's id from its slug, so the QR menu URL can stay human-readable. */
export async function resolveRestaurantBySlug(req: AuthedRequest, res: Response) {
  const { slug } = req.params;
  const restaurant = await prisma.restaurant.findUnique({ where: { slug } });
  if (!restaurant) throw new AppError("Restaurant not found", 404);
  res.json({ id: restaurant.id, name: restaurant.name, slug: restaurant.slug });
}

/** Public, minimal table list so the customer QR menu can resolve a table (or offer a picker in demo mode). */
export async function listPublicTables(req: AuthedRequest, res: Response) {
  const { restaurantId } = req.params;
  const tables = await prisma.restaurantTable.findMany({
    where: { restaurantId },
    orderBy: { code: "asc" },
    select: { id: true, code: true, status: true },
  });
  res.json(tables);
}

/** Public lookup by QR token so the customer app can resolve which table scanned the code. */
export async function resolveByQrToken(req: AuthedRequest, res: Response) {
  const { qrToken } = req.params;
  const table = await prisma.restaurantTable.findUnique({
    where: { qrToken },
    include: { restaurant: true },
  });
  if (!table) throw new AppError("Invalid QR code", 404);
  res.json(table);
}
