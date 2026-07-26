import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";

const createReservationSchema = z.object({
  guestName: z.string(),
  guestPhone: z.string(),
  partySize: z.number().min(1),
  reservedFor: z.string().datetime(),
});

export async function createReservation(req: AuthedRequest, res: Response) {
  const { restaurantId } = req.params;
  const data = createReservationSchema.parse(req.body);
  const reservation = await prisma.reservation.create({
    data: {
      restaurantId,
      guestName: data.guestName,
      guestPhone: data.guestPhone,
      partySize: data.partySize,
      reservedFor: new Date(data.reservedFor),
      userId: req.user?.userId,
    },
  });
  res.status(201).json(reservation);
}

export async function listReservations(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const reservations = await prisma.reservation.findMany({
    where: { restaurantId },
    orderBy: { reservedFor: "asc" },
    include: { table: true },
  });
  res.json(reservations);
}

const updateSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "SEATED", "CANCELLED", "NO_SHOW"]).optional(),
  tableId: z.string().optional(),
});

export async function updateReservation(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const data = updateSchema.parse(req.body);
  const reservation = await prisma.reservation.update({ where: { id }, data });
  res.json(reservation);
}

/** Rough "current queue" estimate: pending reservations + walk-ins waiting for a table. */
export async function getQueueStatus(req: AuthedRequest, res: Response) {
  const { restaurantId } = req.params;
  const [availableTables, occupiedTables, pendingReservations] = await Promise.all([
    prisma.restaurantTable.count({ where: { restaurantId, status: "AVAILABLE" } }),
    prisma.restaurantTable.count({ where: { restaurantId, status: "OCCUPIED" } }),
    prisma.reservation.count({ where: { restaurantId, status: "PENDING" } }),
  ]);

  const estimatedWaitMins = availableTables > 0 ? 0 : Math.min(60, pendingReservations * 8 + occupiedTables * 2);

  res.json({ availableTables, occupiedTables, pendingReservations, estimatedWaitMins });
}
