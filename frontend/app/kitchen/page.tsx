"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DashboardShell } from "@/components/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useRequireRole } from "@/lib/useRequireRole";
import { AlertTriangle, Flame } from "lucide-react";

interface KitchenTicket {
  id: string;
  dish: string;
  tableCode: string;
  quantity: number;
  notes: string | null;
  status: string;
  prepTimeMins: number;
  waitedMins: number;
  priorityScore: number;
  orderId: string;
}

interface IngredientAlert {
  id: string;
  name: string;
  currentStock: number;
  unit: string;
  reorderLevel: number;
}

export default function KitchenPage() {
  const user = useRequireRole(["CHEF", "MANAGER", "OWNER"]);
  const queryClient = useQueryClient();

  const { data: queue } = useQuery({
    queryKey: ["kitchen-queue"],
    queryFn: () => api.get<KitchenTicket[]>("/kitchen/queue"),
    refetchInterval: 5000,
    enabled: !!user,
  });

  const { data: alerts } = useQuery({
    queryKey: ["ingredient-alerts"],
    queryFn: () => api.get<IngredientAlert[]>("/kitchen/ingredient-alerts"),
    refetchInterval: 15000,
    enabled: !!user,
  });

  const advanceStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.patch(`/orders/items/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["kitchen-queue"] }),
  });

  const nextStatus: Record<string, string | null> = {
    PLACED: "ACCEPTED",
    ACCEPTED: "PREPARING",
    PREPARING: "READY",
    READY: null,
  };

  if (!user) return null;

  return (
    <DashboardShell title="Chef · Kitchen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl">Kitchen board</h1>
        <span className="text-xs text-muted flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cardamom animate-pulseDot" /> Live · refreshes every 5s
        </span>
      </div>

      {alerts && alerts.length > 0 && (
        <div className="glass-card rounded-xl2 p-4 mb-6 flex items-start gap-3 border-chili/30">
          <AlertTriangle size={16} className="text-chili mt-0.5 shrink-0" />
          <div className="text-sm">
            <span className="font-medium text-chili">Low stock:</span>{" "}
            {alerts.map((a) => `${a.name} (${a.currentStock}${a.unit})`).join(", ")}
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(queue ?? []).map((ticket) => {
          const urgent = ticket.waitedMins >= ticket.prepTimeMins;
          const next = nextStatus[ticket.status];
          return (
            <div key={ticket.id} className={`glass-card rounded-xl2 p-5 ${urgent ? "border-chili/40" : ""}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-muted">{ticket.tableCode}</span>
                {urgent && <Flame size={14} className="text-chili" />}
              </div>
              <h3 className="font-display text-lg mb-1">
                {ticket.dish} <span className="text-muted text-sm">×{ticket.quantity}</span>
              </h3>
              {ticket.notes && <p className="text-xs text-muted mb-2">Note: {ticket.notes}</p>}
              <div className="flex items-center gap-2 mb-4">
                <Badge tone={urgent ? "chili" : "neutral"}>{ticket.waitedMins}m waited</Badge>
                <Badge tone="neutral">{ticket.status}</Badge>
              </div>
              {next && (
                <Button size="sm" className="w-full" onClick={() => advanceStatus.mutate({ id: ticket.id, status: next })}>
                  Mark {next.toLowerCase()}
                </Button>
              )}
            </div>
          );
        })}
        {queue?.length === 0 && <p className="text-muted text-sm">No pending tickets. Kitchen is caught up.</p>}
      </div>
    </DashboardShell>
  );
}
