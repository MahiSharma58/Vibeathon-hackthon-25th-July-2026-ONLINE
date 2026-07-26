import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { AppError } from "../middlewares/error.middleware";

const createPaymentSchema = z.object({
  orderId: z.string(),
  method: z.enum(["CARD", "UPI", "CASH", "WALLET"]).default("CARD"),
});

/** Cashier generates and settles the final bill for an order. */
export async function generateBill(req: AuthedRequest, res: Response) {
  const { orderId, method } = createPaymentSchema.parse(req.body);

  const order = await prisma.order.findUniqueOrThrow({ where: { id: orderId } });
  if (order.paymentStatus === "PAID") throw new AppError("Order already billed", 409);

  const payment = await prisma.payment.create({
    data: { orderId, amount: order.total, method, status: "PAID" },
  });

  await prisma.order.update({ where: { id: orderId }, data: { status: "BILLED", paymentStatus: "PAID" } });
  await prisma.restaurantTable.update({ where: { id: order.tableId }, data: { status: "NEEDS_CLEANING" } });

  res.status(201).json(payment);
}

const refundSchema = z.object({ orderId: z.string(), reason: z.string() });

export async function refundPayment(req: AuthedRequest, res: Response) {
  const { orderId } = refundSchema.parse(req.body);

  const payment = await prisma.payment.update({
    where: { orderId },
    data: { status: "REFUNDED" },
  });
  await prisma.order.update({ where: { id: orderId }, data: { paymentStatus: "REFUNDED" } });

  res.json(payment);
}

export async function getInvoice(req: AuthedRequest, res: Response) {
  const { orderId } = req.params;
  const order = await prisma.order.findUniqueOrThrow({
    where: { id: orderId },
    include: { items: { include: { menuItem: true } }, payment: true, table: true, restaurant: true },
  });
  res.json(order);
}
