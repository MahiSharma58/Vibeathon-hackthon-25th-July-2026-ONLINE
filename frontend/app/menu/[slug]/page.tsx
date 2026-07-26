"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Plus, Minus, ShoppingCart } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  isVeg: boolean;
  spiceLevel: number;
  isAvailable: boolean;
  allergens: string[];
}
interface Category {
  id: string;
  name: string;
  menuItems: MenuItem[];
}
interface MenuResponse {
  categories: Category[];
}

interface CartLine {
  item: MenuItem;
  quantity: number;
}

interface AiWaiterResponse {
  reply: string;
  source: "gemini" | "rule-based";
  items: MenuItem[];
}
interface PublicTable {
  id: string;
  code: string;
  status: string;
}

export default function CustomerMenuPage() {
  const { slug } = useParams<{ slug: string }>();
  const [cart, setCart] = useState<Record<string, CartLine>>({});
  const [aiQuery, setAiQuery] = useState("");
  const [aiResult, setAiResult] = useState<AiWaiterResponse | null>(null);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [tableId, setTableId] = useState<string>("");

  // The QR code on a physical table encodes /menu/spice-route?t=<qrToken>, which the app
  // would resolve via GET /tables/qr/:qrToken. For this hackathon demo we resolve the
  // restaurant by slug and let the diner pick their table from a dropdown instead.
  const { data: restaurant } = useQuery({
    queryKey: ["restaurant-slug", slug],
    queryFn: () => api.get<{ id: string; name: string }>(`/tables/slug/${slug}`, { auth: false }),
  });
  const restaurantId = restaurant?.id;

  const { data: tables } = useQuery({
    queryKey: ["public-tables", restaurantId],
    queryFn: () => api.get<PublicTable[]>(`/tables/by-restaurant/${restaurantId}`, { auth: false }),
    enabled: !!restaurantId,
  });

  const { data: menu } = useQuery({
    queryKey: ["menu", restaurantId],
    queryFn: () => api.get<MenuResponse>(`/menu/${restaurantId}`, { auth: false }),
    enabled: !!restaurantId,
  });

interface TrackedOrder {
  status: string;
}

  const { data: order } = useQuery({
    queryKey: ["order", placedOrderId],
    queryFn: () => api.get<TrackedOrder>(`/orders/${placedOrderId}`, { auth: false }),
    enabled: !!placedOrderId,
    refetchInterval: 5000,
  });

  const askAi = useMutation({
    mutationFn: (query: string) =>
      api.post<AiWaiterResponse>(`/ai/${restaurantId}/ask-waiter`, { query }, { auth: false }),
    onSuccess: (data) => setAiResult(data),
  });

  const placeOrder = useMutation({
    mutationFn: () =>
      api.post<{ id: string }>(
        `/orders/${restaurantId}/place`,
        {
          tableId,
          items: Object.values(cart).map((l) => ({ menuItemId: l.item.id, quantity: l.quantity })),
        },
        { auth: false }
      ),
    onSuccess: (data) => {
      setPlacedOrderId(data.id);
      setCart({});
    },
  });

  function addToCart(item: MenuItem) {
    setCart((c) => ({ ...c, [item.id]: { item, quantity: (c[item.id]?.quantity ?? 0) + 1 } }));
  }
  function removeFromCart(item: MenuItem) {
    setCart((c) => {
      const existing = c[item.id];
      if (!existing) return c;
      if (existing.quantity <= 1) {
        const { [item.id]: _, ...rest } = c;
        return rest;
      }
      return { ...c, [item.id]: { ...existing, quantity: existing.quantity - 1 } };
    });
  }

  const cartLines = Object.values(cart);
  const cartTotal = cartLines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);

  return (
    <main className="min-h-screen pb-32">
      <header className="px-6 md:px-10 py-6 border-b border-hairline sticky top-0 bg-surface/90 backdrop-blur z-20">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-widest text-saffron mb-1">{restaurant?.name ?? "Loading..."}</p>
            <h1 className="font-display text-2xl">Menu</h1>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-muted">Table (demo — normally set by QR scan)</label>
            <select
              value={tableId}
              onChange={(e) => setTableId(e.target.value)}
              className="rounded-lg border border-hairline bg-transparent px-2 py-1.5 text-sm outline-none focus:border-saffron"
            >
              <option value="">Select table</option>
              {(tables ?? []).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* AI Waiter */}
      <section className="px-6 md:px-10 py-6">
        <div className="glass-card rounded-xl2 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-saffron" />
            <h2 className="font-display text-base">Ask the AI waiter</h2>
          </div>
          <div className="flex gap-2">
            <input
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder='Try: "I am diabetic" or "under ₹300" or "less spicy"'
              className="flex-1 rounded-lg border border-hairline bg-transparent px-3 py-2 text-sm outline-none focus:border-saffron"
              onKeyDown={(e) => e.key === "Enter" && aiQuery && askAi.mutate(aiQuery)}
            />
            <Button size="sm" onClick={() => aiQuery && askAi.mutate(aiQuery)} disabled={askAi.isPending}>
              Ask
            </Button>
          </div>
          {aiResult && (
            <div className="mt-4">
              <p className="text-sm text-muted mb-3">{aiResult.reply}</p>
              <div className="flex flex-wrap gap-2">
                {aiResult.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="text-xs border border-saffron/40 text-saffron rounded-full px-3 py-1.5 hover:bg-saffron/10"
                  >
                    + {item.name} · ₹{item.price}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Order tracking banner */}
      {placedOrderId && order && (
        <section className="px-6 md:px-10 mb-6">
          <div className="glass-card rounded-xl2 p-5 border-cardamom/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted mb-1">Order placed</p>
                <p className="font-display text-lg">Status: {order.status}</p>
              </div>
              <Badge tone="cardamom">Live</Badge>
            </div>
          </div>
        </section>
      )}

      {/* Menu categories */}
      <section className="px-6 md:px-10 space-y-10">
        {(menu?.categories ?? []).map((cat) => (
          <div key={cat.id}>
            <h2 className="font-display text-xl mb-4">{cat.name}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cat.menuItems.map((item) => (
                <div key={item.id} className="glass-card rounded-xl2 p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <Badge tone={item.isVeg ? "cardamom" : "chili"}>{item.isVeg ? "Veg" : "Non-veg"}</Badge>
                    </div>
                    {item.description && <p className="text-xs text-muted mb-2">{item.description}</p>}
                    <p className="font-mono text-sm mb-3">₹{item.price}</p>
                  </div>
                  {!item.isAvailable ? (
                    <Badge tone="neutral">Currently unavailable</Badge>
                  ) : cart[item.id] ? (
                    <div className="flex items-center gap-3">
                      <button onClick={() => removeFromCart(item)} className="p-1.5 rounded-full border border-hairline">
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-mono">{cart[item.id].quantity}</span>
                      <button onClick={() => addToCart(item)} className="p-1.5 rounded-full border border-hairline">
                        <Plus size={12} />
                      </button>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => addToCart(item)}>
                      Add
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Cart bar */}
      {cartLines.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-30 px-6 md:px-10 py-4 border-t border-hairline bg-surface/95 backdrop-blur">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            <div className="flex items-center gap-2 text-sm">
              <ShoppingCart size={16} />
              {cartLines.reduce((s, l) => s + l.quantity, 0)} items · ₹{cartTotal.toFixed(0)}
            </div>
            <Button onClick={() => placeOrder.mutate()} disabled={placeOrder.isPending || !tableId}>
              {!tableId ? "Select a table first" : placeOrder.isPending ? "Placing..." : "Place order"}
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
