"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DashboardShell } from "@/components/DashboardShell";
import { useRequireRole } from "@/lib/useRequireRole";

interface Restaurant {
  id: string;
  name: string;
  slug: string;
  _count: { users: number; orders: number };
}
interface PlatformStats {
  restaurantCount: number;
  userCount: number;
  orderCount: number;
  totalRevenue: number;
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass-card rounded-xl2 p-5">
      <p className="text-xs text-muted mb-1">{label}</p>
      <p className="font-display text-2xl">{value}</p>
    </div>
  );
}

export default function AdminPage() {
  const user = useRequireRole(["SUPER_ADMIN"]);

  const { data: stats } = useQuery({
    queryKey: ["platform-stats"],
    queryFn: () => api.get<PlatformStats>("/admin/analytics"),
    enabled: !!user,
  });
  const { data: restaurants } = useQuery({
    queryKey: ["restaurants"],
    queryFn: () => api.get<Restaurant[]>("/admin/restaurants"),
    enabled: !!user,
  });

  if (!user) return null;

  return (
    <DashboardShell title="Super Admin">
      <h1 className="font-display text-2xl mb-6">Platform overview</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Restaurants" value={stats?.restaurantCount ?? 0} />
        <StatCard label="Total users" value={stats?.userCount ?? 0} />
        <StatCard label="Total orders" value={stats?.orderCount ?? 0} />
        <StatCard label="Platform revenue" value={`₹${(stats?.totalRevenue ?? 0).toFixed(0)}`} />
      </div>

      <div className="glass-card rounded-xl2 p-6">
        <h2 className="font-display text-lg mb-4">Restaurants</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted border-b border-hairline">
              <th className="py-2 font-normal">Name</th>
              <th className="py-2 font-normal">Slug</th>
              <th className="py-2 font-normal">Users</th>
              <th className="py-2 font-normal">Orders</th>
            </tr>
          </thead>
          <tbody>
            {(restaurants ?? []).map((r) => (
              <tr key={r.id} className="border-b border-hairline last:border-0">
                <td className="py-2.5">{r.name}</td>
                <td className="py-2.5 font-mono text-xs text-muted">{r.slug}</td>
                <td className="py-2.5">{r._count.users}</td>
                <td className="py-2.5">{r._count.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
