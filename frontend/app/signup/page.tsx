"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";

interface FormValues {
  name: string;
  email: string;
  password: string;
}

export default function SignupPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);
  const router = useRouter();

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    setError(null);
    try {
      // New signups default to CUSTOMER; staff accounts are provisioned by a manager via /manager > Staff.
      const data = await api.post<{ token: string; user: any }>(
        "/auth/signup",
        { ...values, role: "CUSTOMER" },
        { auth: false }
      );
      setSession(data.token, data.user);
      router.push("/menu/spice-route");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="glass-card rounded-xl2 p-8 w-full max-w-sm">
        <h1 className="font-display text-2xl mb-1">Create your account</h1>
        <p className="text-sm text-muted mb-6">Order, track, and get personalized recommendations.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs text-muted block mb-1.5">Name</label>
            <input
              className="w-full rounded-lg border border-hairline bg-transparent px-3 py-2 text-sm outline-none focus:border-saffron"
              {...register("name", { required: true })}
            />
            {errors.name && <p className="text-xs text-chili mt-1">Name is required</p>}
          </div>
          <div>
            <label className="text-xs text-muted block mb-1.5">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border border-hairline bg-transparent px-3 py-2 text-sm outline-none focus:border-saffron"
              {...register("email", { required: true })}
            />
            {errors.email && <p className="text-xs text-chili mt-1">Email is required</p>}
          </div>
          <div>
            <label className="text-xs text-muted block mb-1.5">Password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-hairline bg-transparent px-3 py-2 text-sm outline-none focus:border-saffron"
              {...register("password", { required: true, minLength: 6 })}
            />
            {errors.password && <p className="text-xs text-chili mt-1">Minimum 6 characters</p>}
          </div>
          {error && <p className="text-xs text-chili">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating account..." : "Sign up"}
          </Button>
        </form>

        <p className="text-xs text-muted mt-6 text-center">
          Already have an account? <Link href="/login" className="text-saffron">Log in</Link>
        </p>
      </div>
    </main>
  );
}
