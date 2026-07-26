import { logger } from "../utils/logger";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
const GEMINI_URL = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(prompt: string, systemInstruction?: string): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new AiUnavailableError("GEMINI_API_KEY not configured");
  }

  const body: Record<string, unknown> = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
  };
  if (systemInstruction) {
    body.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  const res = await fetch(GEMINI_URL(GEMINI_MODEL), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${text}`);
  }

  const data: any = await res.json();
  const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini API returned no content");
  return text;
}

export class AiUnavailableError extends Error {}

interface MenuItemForAi {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
  spiceLevel: number;
  calories: number | null;
  allergens: string[];
  isAvailable: boolean;
}

/**
 * AI Waiter: takes a free-text customer request ("I am diabetic", "under 300", "less spicy")
 * and returns recommended menu item IDs + a short natural-language reply.
 * Falls back to simple rule-based filtering if Gemini isn't configured.
 */
export async function getAiWaiterRecommendation(query: string, menu: MenuItemForAi[]) {
  const available = menu.filter((m) => m.isAvailable);

  try {
    const menuJson = JSON.stringify(
      available.map((m) => ({
        id: m.id,
        name: m.name,
        price: m.price,
        veg: m.isVeg,
        spiceLevel: m.spiceLevel,
        calories: m.calories,
        allergens: m.allergens,
      }))
    );

    const system =
      "You are IntelliDine AI Waiter. Given a JSON menu and a customer request, " +
      "pick the best matching items and reply ONLY with strict JSON: " +
      '{"reply": "short friendly sentence", "recommendedItemIds": ["id1","id2"]}. ' +
      "No markdown, no extra text.";

    const prompt = `Menu: ${menuJson}\n\nCustomer says: "${query}"`;
    const raw = await callGemini(prompt, system);
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return {
      reply: parsed.reply as string,
      recommendedItemIds: parsed.recommendedItemIds as string[],
      source: "gemini" as const,
    };
  } catch (err) {
    if (!(err instanceof AiUnavailableError)) {
      logger.warn("Gemini call failed, falling back to rule-based AI waiter", { error: (err as Error).message });
    }
    return ruleBasedRecommendation(query, available);
  }
}

function ruleBasedRecommendation(query: string, menu: MenuItemForAi[]) {
  const q = query.toLowerCase();
  let filtered = [...menu];

  const priceMatch = q.match(/under\s*(?:₹|rs\.?|inr)?\s*(\d+)/);
  if (priceMatch) {
    const max = Number(priceMatch[1]);
    filtered = filtered.filter((m) => m.price <= max);
  }

  if (q.includes("diabetic") || q.includes("sugar") || q.includes("low carb")) {
    filtered = filtered.filter((m) => (m.calories ?? 0) < 500);
  }

  if (q.includes("less spicy") || q.includes("mild")) {
    filtered = filtered.filter((m) => m.spiceLevel <= 2);
  } else if (q.includes("spicy")) {
    filtered = filtered.filter((m) => m.spiceLevel >= 3);
  }

  if (q.includes("veg") && !q.includes("non-veg") && !q.includes("nonveg")) {
    filtered = filtered.filter((m) => m.isVeg);
  }

  ["nuts", "dairy", "gluten", "egg", "shellfish"].forEach((allergen) => {
    if (q.includes(`no ${allergen}`) || q.includes(`${allergen} allerg`)) {
      filtered = filtered.filter((m) => !m.allergens.includes(allergen));
    }
  });

  const top = filtered.slice(0, 5);
  return {
    reply:
      top.length > 0
        ? `Based on what you're looking for, I'd suggest: ${top.map((m) => m.name).join(", ")}.`
        : "I couldn't find a perfect match, but let me know your budget or dietary needs and I'll try again.",
    recommendedItemIds: top.map((m) => m.id),
    source: "rule-based" as const,
  };
}

interface OrderItemForAi {
  id: string;
  menuItemName: string;
  prepTimeMins: number;
  status: string;
  createdAt: string;
}

/** AI Kitchen Assistant: suggests prep priority order for pending kitchen tickets. */
export async function getKitchenPriority(items: OrderItemForAi[]) {
  // Simple, explainable heuristic: older + shorter prep time first, weighted score.
  const now = Date.now();
  const scored = items.map((item) => {
    const waitedMins = (now - new Date(item.createdAt).getTime()) / 60000;
    const score = waitedMins * 1.5 - item.prepTimeMins * 0.5;
    return { ...item, waitedMins: Math.round(waitedMins), priorityScore: Math.round(score * 10) / 10 };
  });
  return scored.sort((a, b) => b.priorityScore - a.priorityScore);
}

/** AI Business Advisor: generates a short daily report from raw analytics numbers. */
export async function getBusinessAdvisorReport(stats: {
  revenueToday: number;
  ordersToday: number;
  topDishes: { name: string; count: number }[];
  lowStock: { name: string; currentStock: number; unit: string }[];
  peakHour: string;
}) {
  try {
    const system =
      "You are IntelliDine AI Business Advisor for a restaurant owner. " +
      "Given daily stats, write a concise report (max 120 words) with 2-3 concrete action suggestions " +
      "(e.g. staffing, inventory, pricing, bundles). Plain text, no markdown.";
    const prompt = `Stats: ${JSON.stringify(stats)}`;
    const text = await callGemini(prompt, system);
    return { report: text.trim(), source: "gemini" as const };
  } catch (err) {
    if (!(err instanceof AiUnavailableError)) {
      logger.warn("Gemini business advisor failed, using fallback", { error: (err as Error).message });
    }
    const lines = [
      `Revenue today: ₹${stats.revenueToday.toFixed(0)} across ${stats.ordersToday} orders.`,
      stats.topDishes[0]
        ? `Top seller: ${stats.topDishes[0].name} (${stats.topDishes[0].count} sold) — consider a combo bundle around it.`
        : "",
      stats.peakHour ? `Peak hour is ${stats.peakHour} — consider adding floor staff during this window.` : "",
      stats.lowStock.length > 0
        ? `Low stock alert: ${stats.lowStock.map((s) => s.name).join(", ")} — reorder soon to avoid 86'ing dishes.`
        : "Inventory levels look healthy.",
    ].filter(Boolean);
    return { report: lines.join(" "), source: "rule-based" as const };
  }
}
