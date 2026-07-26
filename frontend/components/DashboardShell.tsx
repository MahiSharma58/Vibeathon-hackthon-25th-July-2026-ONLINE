"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "@/lib/theme";
import { useAuthStore } from "@/lib/store";
import { Moon, Sun, LogOut } from "lucide-react";

export function DashboardShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { theme, toggle } = useTheme();
  const { user, clearSession } = useAuthStore();
  const router = useRouter();

  return (
    <div className="min-h-screen flex">
      <aside className="w-56 shrink-0 border-r border-hairline px-5 py-6 hidden md:flex flex-col justify-between">
        <div>
          <Link href="/" className="font-display text-lg block mb-8">
            IntelliDine <span className="text-saffron">AI</span>
          </Link>
          <p className="text-xs uppercase tracking-wider text-muted mb-1">{title}</p>
          {user && <p className="text-sm">{user.name}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={toggle} className="flex items-center gap-2 text-xs text-muted hover:text-[color:var(--text)]">
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <button
            onClick={() => {
              clearSession();
              router.push("/login");
            }}
            className="flex items-center gap-2 text-xs text-muted hover:text-chili"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 px-6 md:px-10 py-8 overflow-x-hidden">{children}</main>
    </div>
  );
}
