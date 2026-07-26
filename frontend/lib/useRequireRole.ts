"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore, Role } from "@/lib/store";

export function useRequireRole(allowed: Role[]) {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!allowed.includes(user.role)) {
      router.replace("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return user;
}
