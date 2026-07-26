import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { AppError } from "../middlewares/error.middleware";
import { getIo } from "../utils/socket";

const orderItemSchema = z.object({
  menuItemId: z.string(),
  quantity: z.number().min(1),
  notes: z.string().optional(),
});

const createOrderSchema = z.object({
  tableId: z.string(),
  items: z.array(orderItemSchema).min(1),
  couponCode: z.string().optional(),
});

/** Customer places an order via the QR menu. No auth required (guest ordering). */
export async function createOrder(req: AuthedRequest, res: Response) {
  const { restaurantId } = req.params;
  const data = createOrderSchema.parse(req.body);

  const table = await prisma.restaurantTable.findFirst({
    where: { id: data.tableId, restaurantId },
  });
  if (!table) throw new AppError("Table not found for this restaurant", 404);

  const menuItems = await prisma.menuItem.findMany({
    where: { id: { in: data.items.map((i) => i.menuItemId) }, restaurantId },
  });
  if (menuItems.length !== data.items.length) {
    throw new AppError("One or more menu items are invalid", 400);
  }
  const unavailable = menuItems.filter((m) => !m.isAvailable);
  if (unavailable.length > 0) {
    throw new AppError(`Unavailable right now: ${unavailable.map((m) => m.name).join(", ")}`, 409);
  }

  let coupon = null;
  if (data.couponCode) {
    coupon = await prisma.coupon.findFirst({
      where: { code: data.couponCode, restaurantId, isActive: true },
    });
    if (!coupon) throw new AppError("Invalid or expired coupon", 400);
  }

  const restaurant = await prisma.restaurant.findUniqueOrThrow({ where: { id: restaurantId } });

  const subtotal = data.items.reduce((sum, i) => {
    const menuItem = menuItems.find((m) => m.id === i.menuItemId)!;
    return sum + menuItem.price * i.quantity;
  }, 0);
  const discount = coupon ? (subtotal * coupon.percentOff) / 100 : 0;
  const gstAmount = ((subtotal - discount) * restaurant.gstPercent) / 100;
  const total = subtotal - discount + gstAmount;

  const order = await prisma.order.create({
    data: {
      restaurantId,
      tableId: data.tableId,
      subtotal,
      discount,
      gstAmount,
      total,
      couponId: coupon?.id,
      items: {
        create: data.items.map((i) => {
          const menuItem = menuItems.find((m) => m.id === i.menuItemId)!;
          return {
            menuItemId: i.menuItemId,
            quantity: i.quantity,
            unitPrice: menuItem.price,
            notes: i.notes,
          };
        }),
      },
    },
    include: { items: { include: { menuItem: true } }, table: true },
  });

  await prisma.restaurantTable.update({ where: { id: data.tableId }, data: { status: "OCCUPIED" } });

  getIo()?.to(`restaurant:${restaurantId}`).emit("order:new", order);

  res.status(201).json(order);
}

export async function listOrders(req: AuthedRequest, res: Response) {
  const restaurantId = req.user!.restaurantId!;
  const { status } = req.query;

  const orders = await prisma.order.findMany({
    where: { restaurantId, ...(status ? { status: String(status) as never } : {}) },
    include: { items: { include: { menuItem: true } }, table: true, waiter: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(orders);
}

export async function getOrder(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const order = await prisma.order.findUniqueOrThrow({
    where: { id },
    include: { items: { include: { menuItem: true } }, table: true, waiter: true, payment: true },
  });
  res.json(order);
}

const updateStatusSchema = z.object({
  status: z.enum(["PLACED", "ACCEPTED", "PREPARING", "READY", "SERVED", "BILLED", "CANCELLED"]),
});

/** Used by waiter (accept/serve) and chef (preparing/ready) to move an order through its lifecycle. */
export async function updateOrderStatus(req: AuthedRequest, res: Response) {
  const { id } = req.params;
  const { status } = updateStatusSchema.parse(req.body);

  const order = await prisma.order.update({
    where: { id },
    data: { status, waiterId: req.user!.role === "WAITER" ? req.user!.userId : undefined },
    include: { items: true, table: true },
  });

  getIo()?.to(`restaurant:${order.restaurantId}`).emit("order:updated", order);
  res.json(order);
}

const updateItemStatusSchema = z.object({ status: z.enum(["PLACED", "ACCEPTED", "PREPARING", "READY"]) });

/** Chef updates an individual dish's cooking status (kitchen board granularity). */
export async function updateOrderItemStatus(req: AuthedRequest, res: Response) {
  const { itemId } = req.params;
  const { status } = updateItemStatusSchema.parse(req.body);

  const item = await prisma.orderItem.update({
    where: { id: itemId },
    data: {
      status,
      startedAt: status === "PREPARING" ? new Date() : undefined,
      readyAt: status === "READY" ? new Date() : undefined,
    },
    include: { order: true },
  });

  getIo()?.to(`restaurant:${item.order.restaurantId}`).emit("orderItem:updated", item);
  res.json(item);
}

/** Waiter/customer requests: call waiter, water, bill. */
export async function raiseTableRequest(req: AuthedRequest, res: Response) {
  const { restaurantId, tableId } = req.params;
  const { type } = z.object({ type: z.enum(["CALL_WAITER", "WATER", "BILL"]) }).parse(req.body);

  const notification = await prisma.notification.create({
    data: {
      restaurantId,
      title: `Table request: ${type.replace("_", " ")}`,
      message: `Table requested ${type.replace("_", " ").toLowerCase()}`,
      type,
    },
  });

  getIo()?.to(`restaurant:${restaurantId}`).emit("table:request", { tableId, ...notification });
  res.status(201).json(notification);
}
