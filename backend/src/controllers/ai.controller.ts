import { Response } from "express";
import { z } from "zod";
import { prisma } from "../utils/prisma";
import { AuthedRequest } from "../middlewares/auth.middleware";
import { getAiWaiterRecommendation } from "../services/ai.service";

const querySchema = z.object({ query: z.string().min(1) });

/** Public endpoint used by the customer QR menu chat widget. */
export async function askAiWaiter(req: AuthedRequest, res: Response) {
  const { restaurantId } = req.params;
  const { query } = querySchema.parse(req.body);

  const menu = await prisma.menuItem.findMany({ where: { restaurantId } });
  const result = await getAiWaiterRecommendation(query, menu);

  const recommendedItems = await prisma.menuItem.findMany({
    where: { id: { in: result.recommendedItemIds } },
  });

  res.json({ reply: result.reply, source: result.source, items: recommendedItems });
}
