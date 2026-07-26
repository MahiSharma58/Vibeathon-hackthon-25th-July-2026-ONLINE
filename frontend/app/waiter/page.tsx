"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DashboardShell } from "@/components/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useRequireRole } from "@/lib/useRequireRole";

interface OrderItem {
  id: string;
  quantity: number;
  menuItem: { name: string };
}

interface Order {
  id: string;
  status: string;
  total: number;
  table: { code: string };
  items: OrderItem[];
}

const statusTone: Record<string, "saffron" | "cardamom" | "neutral" | "chili"> = {
  PLACED: "neutral",
  ACCEPTED: "saffron",
  PREPARING: "saffron",
  READY: "cardamom",
  SERVED: "neutral",
  BILLED: "neutral",
  CANCELLED: "chili",
};

export default function WaiterPage() {
  const user = useRequireRole(["WAITER", "MANAGER", "OWNER"]);
  const queryClient = useQueryClient();

  const { data: orders } = useQuery({
    queryKey: ["waiter-orders"],
    queryFn: () => api.get<Order[]>("/orders"),
    refetchInterval: 6000,
    enabled: !!user,
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => api.patch(`/orders/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["waiter-orders"] }),
  });

  if (!user) return null;

  const active = (orders ?? []).filter((o) => !["BILLED", "CANCELLED"].includes(o.status));
  const readyToServe = active.filter((o) => o.status === "READY");

  return (
    <DashboardShell title="Waiter">
      <h1 className="font-display text-2xl mb-1">Your floor</h1>
      <p className="text-sm text-muted mb-6">{readyToServe.length} order(s) ready to serve right now.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {active.map((order) => (
          <div key={order.id} className={`glass-card rounded-xl2 p-5 ${order.status === "READY" ? "border-cardamom/40" : ""}`}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-muted">{order.table.code}</span>
              <Badge tone={statusTone[order.status]}>{order.status}</Badge>
            </div>
            <ul className="text-sm space-y-1 mb-3">
              {order.items.map((i) => (
                <li key={i.id}>
                  {i.quantity}× {i.menuItem.name}
                </li>
              ))}
            </ul>
            <p className="font-mono text-sm mb-4">₹{order.total.toFixed(0)}</p>
            <div className="flex gap-2">
              {order.status === "PLACED" && (
                <Button size="sm" onClick={() => updateStatus.mutate({ id: order.id, status: "ACCEPTED" })}>
                  Accept
                </Button>
              )}
              {order.status === "READY" && (
                <Button size="sm" onClick={() => updateStatus.mutate({ id: order.id, status: "SERVED" })}>
                  Mark served
                </Button>
              )}
            </div>
          </div>
        ))}
        {active.length === 0 && <p className="text-muted text-sm">No active orders on your floor.</p>}
      </div>
    </DashboardShell>
  );
}
