"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DashboardShell } from "@/components/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { useRequireRole } from "@/lib/useRequireRole";
import { Sparkles } from "lucide-react";

interface Overview {
  ordersToday: number;
  revenueToday: number;
  activeTables: number;
  totalTables: number;
  pendingReservations: number;
}
interface TopDish {
  menuItem: { name: string } | undefined;
  unitsSold: number;
}
interface Prediction {
  name: string;
  unit: string;
  currentStock: number;
  daysUntilStockout: number | null;
  shouldReorder: boolean;
}
interface Insight {
  report: string;
  source: "gemini" | "rule-based";
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass-card rounded-xl2 p-5">
      <p className="text-xs text-muted mb-1">{label}</p>
      <p className="font-display text-2xl">{value}</p>
    </div>
  );
}

export default function ManagerPage() {
  const user = useRequireRole(["MANAGER", "OWNER", "CASHIER"]);

  const { data: overview } = useQuery({
    queryKey: ["overview"],
    queryFn: () => api.get<Overview>("/analytics/overview"),
    enabled: !!user,
  });
  const { data: topDishes } = useQuery({
    queryKey: ["top-dishes"],
    queryFn: () => api.get<TopDish[]>("/analytics/top-dishes"),
    enabled: !!user,
  });
  const { data: predictions } = useQuery({
    queryKey: ["inventory-predict"],
    queryFn: () => api.get<Prediction[]>("/inventory/predict"),
    enabled: !!user,
  });
  const { data: insight, isLoading: insightLoading } = useQuery({
    queryKey: ["ai-insight"],
    queryFn: () => api.get<Insight>("/analytics/ai-insights"),
    enabled: !!user,
  });

  if (!user) return null;

  return (
    <DashboardShell title="Manager · Owner">
      <h1 className="font-display text-2xl mb-6">Today at Spice Route</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Revenue today" value={`₹${(overview?.revenueToday ?? 0).toFixed(0)}`} />
        <StatCard label="Orders today" value={overview?.ordersToday ?? 0} />
        <StatCard label="Tables occupied" value={`${overview?.activeTables ?? 0}/${overview?.totalTables ?? 0}`} />
        <StatCard label="Pending reservations" value={overview?.pendingReservations ?? 0} />
      </div>

      <div className="glass-card rounded-xl2 p-6 mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-saffron" />
          <h2 className="font-display text-lg">AI Business Advisor</h2>
          {insight && <Badge tone="neutral">{insight.source === "gemini" ? "Gemini" : "Rule-based"}</Badge>}
        </div>
        <p className="text-sm text-muted leading-relaxed">
          {insightLoading ? "Generating today's report..." : insight?.report}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl2 p-6">
          <h2 className="font-display text-lg mb-4">Top dishes</h2>
          <ul className="space-y-2">
            {(topDishes ?? []).slice(0, 6).map((d, i) => (
              <li key={i} className="flex items-center justify-between text-sm">
                <span>{d.menuItem?.name ?? "Unknown"}</span>
                <span className="font-mono text-muted">{d.unitsSold} sold</span>
              </li>
            ))}
            {topDishes?.length === 0 && <p className="text-sm text-muted">No orders yet.</p>}
          </ul>
        </div>

        <div className="glass-card rounded-xl2 p-6">
          <h2 className="font-display text-lg mb-4">Inventory forecast</h2>
          <ul className="space-y-3">
            {(predictions ?? []).map((p, i) => (
              <li key={i} className="flex items-center justify-between text-sm">
                <span>{p.name}</span>
                <span className="flex items-center gap-2">
                  {p.shouldReorder && <Badge tone="chili">Reorder</Badge>}
                  <span className="font-mono text-muted text-xs">
                    {p.daysUntilStockout !== null ? `${p.daysUntilStockout}d left` : "—"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}
