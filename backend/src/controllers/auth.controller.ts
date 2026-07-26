import { Response } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { signToken } from "../utils/jwt";
import { AppError } from "../middlewares/error.middleware";
import { AuthedRequest } from "../middlewares/auth.middleware";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z
    .enum(["CUSTOMER", "WAITER", "CHEF", "CASHIER", "MANAGER", "OWNER", "SUPER_ADMIN"])
    .default("CUSTOMER"),
  restaurantId: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function signup(req: AuthedRequest, res: Response) {
  const data = signupSchema.parse(req.body);

  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) throw new AppError("Email already registered", 409);

  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash,
      role: data.role,
      restaurantId: data.restaurantId,
    },
  });

  const token = signToken({ userId: user.id, role: user.role, restaurantId: user.restaurantId });
  res.cookie("token", token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  res.status(201).json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role, restaurantId: user.restaurantId },
  });
}

export async function login(req: AuthedRequest, res: Response) {
  const data = loginSchema.parse(req.body);

  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user || !user.passwordHash) throw new AppError("Invalid email or password", 401);

  const valid = await bcrypt.compare(data.password, user.passwordHash);
  if (!valid) throw new AppError("Invalid email or password", 401);

  const token = signToken({ userId: user.id, role: user.role, restaurantId: user.restaurantId });
  res.cookie("token", token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role, restaurantId: user.restaurantId },
  });
}

export async function me(req: AuthedRequest, res: Response) {
  if (!req.user) throw new AppError("Not authenticated", 401);
  const user = await prisma.user.findUnique({ where: { id: req.user.userId } });
  if (!user) throw new AppError("User not found", 404);
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role, restaurantId: user.restaurantId });
}

export async function logout(_req: AuthedRequest, res: Response) {
  res.clearCookie("token");
  res.json({ success: true });
}

/**
 * Google OAuth stub. In production this exchanges an ID token (from Google Identity Services
 * on the frontend) for a verified email, then upserts the user. Wire up `google-auth-library`
 * to verify `idToken` server-side before trusting the email.
 */
export async function googleLoginStub(req: AuthedRequest, res: Response) {
  const { email, name } = z.object({ email: z.string().email(), name: z.string() }).parse(req.body);

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { name, email, role: "CUSTOMER" } });
  }

  const token = signToken({ userId: user.id, role: user.role, restaurantId: user.restaurantId });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
