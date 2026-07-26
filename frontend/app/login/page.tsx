"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";

interface FormValues {
  email: string;
  password: string;
}

const demoAccounts = [
  "owner@spiceroute.demo",
  "manager@spiceroute.demo",
  "waiter@spiceroute.demo",
  "chef@spiceroute.demo",
  "cashier@spiceroute.demo",
  "admin@intellidine.demo",
];

const roleHome: Record<string, string> = {
  WAITER: "/waiter",
  CHEF: "/kitchen",
  CASHIER: "/manager",
  MANAGER: "/manager",
  OWNER: "/manager",
  SUPER_ADMIN: "/admin",
  CUSTOMER: "/menu/spice-route",
};

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);
  const router = useRouter();

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post<{ token: string; user: any }>("/auth/login", values, { auth: false });
      setSession(data.token, data.user);
      router.push(roleHome[data.user.role] || "/");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="glass-card rounded-xl2 p-8 w-full max-w-sm">
        <h1 className="font-display text-2xl mb-1">Welcome back</h1>
        <p className="text-sm text-muted mb-6">Log in to your IntelliDine dashboard.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs text-muted block mb-1.5">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border border-hairline bg-transparent px-3 py-2 text-sm outline-none focus:border-saffron"
              placeholder="owner@spiceroute.demo"
              {...register("email", { required: true })}
            />
            {errors.email && <p className="text-xs text-chili mt-1">Email is required</p>}
          </div>
          <div>
            <label className="text-xs text-muted block mb-1.5">Password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-hairline bg-transparent px-3 py-2 text-sm outline-none focus:border-saffron"
              placeholder="password123"
              {...register("password", { required: true })}
            />
            {errors.password && <p className="text-xs text-chili mt-1">Password is required</p>}
          </div>
          {error && <p className="text-xs text-chili">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-hairline">
          <p className="text-xs text-muted mb-2">Demo accounts (password: password123)</p>
          <div className="flex flex-wrap gap-1.5">
            {demoAccounts.map((email) => (
              <span key={email} className="font-mono text-[10px] text-muted bg-[color:var(--bg-elevated)] border border-hairline rounded px-1.5 py-0.5">
                {email}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted mt-6 text-center">
          No account? <Link href="/signup" className="text-saffron">Sign up</Link>
        </p>
      </div>
    </main>
  );
}
