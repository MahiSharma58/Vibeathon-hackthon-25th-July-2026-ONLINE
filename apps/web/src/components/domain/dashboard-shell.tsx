"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronRight, LayoutDashboard, Menu, MoonStar, Search, Settings2, SunMedium, UtensilsCrossed, X } from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DashboardShellProps = {
  children: ReactNode;
};

const navigation = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Orders", icon: UtensilsCrossed },
  { label: "Menu", icon: Menu },
  { label: "Reservations", icon: Search },
  { label: "Staff", icon: Settings2 },
  { label: "Analytics", icon: ChevronRight }
];

export function DashboardShell({ children }: DashboardShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("restaurantos-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setDarkMode(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("restaurantos-theme", darkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const currentDateLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric"
      }).format(new Date()),
    []
  );

  return (
    <div className="min-h-screen bg-hero-gradient text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 p-4 sm:p-6 lg:p-8">
        <aside className="hidden w-72 shrink-0 flex-col rounded-[28px] border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/60 lg:flex">
          <div className="flex items-center gap-3 px-1 pb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">RestaurantOS</p>
              <h1 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">Control Center</h1>
            </div>
          </div>

          <nav className="space-y-1.5" aria-label="Primary">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href="#"
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5",
                    item.active
                      ? "bg-slate-900 text-white shadow-soft dark:bg-white dark:text-slate-950"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.active ? <Badge variant="success">Live</Badge> : null}
                </a>
              );
            })}
          </nav>

          <div className="mt-auto rounded-[24px] border border-emerald-500/15 bg-emerald-500/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">Today</p>
            <div className="mt-2 flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-slate-950 dark:text-white">84%</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">Table occupancy</p>
              </div>
              <Badge variant="success">+12%</Badge>
            </div>
          </div>
        </aside>

        {drawerOpen ? (
          <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
            <button
              aria-label="Close navigation"
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="absolute left-4 top-4 w-[calc(100%-2rem)] rounded-[28px] border border-white/70 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-slate-950">
              <div className="flex items-center justify-between pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">RestaurantOS</p>
                  <h2 className="text-lg font-bold text-slate-950 dark:text-white">Navigation</h2>
                </div>
                <button
                  aria-label="Close drawer"
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
                  onClick={() => setDrawerOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href="#"
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium",
                        item.active
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                          : "bg-slate-50 text-slate-600 dark:bg-white/5 dark:text-slate-300"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      {item.active ? <Badge variant="success">Live</Badge> : null}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        <main className="min-w-0 flex-1">
          <div className="glass sticky top-4 z-30 mb-6 rounded-[28px] border border-white/70 px-4 py-4 shadow-soft dark:border-white/10 sm:px-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3 lg:hidden">
                <Button variant="outline" size="icon" onClick={() => setDrawerOpen(true)} aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">RestaurantOS</p>
                  <h2 className="text-lg font-bold text-slate-950 dark:text-white">Dashboard</h2>
                </div>
              </div>

              <div className="hidden items-center gap-3 lg:flex">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">RestaurantOS</p>
                  <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">Dashboard</h2>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
                <div className="relative w-full sm:max-w-md lg:w-[360px]">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    aria-label="Search dashboard"
                    placeholder="Search orders, reservations, menu items..."
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white/80 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-50"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="hidden sm:inline-flex">
                    {currentDateLabel}
                  </Badge>
                  <Button variant="outline" size="icon" onClick={() => setDarkMode((current) => !current)} aria-label="Toggle dark mode">
                    {darkMode ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
                  </Button>
                  <Button className="hidden sm:inline-flex">New Order</Button>
                </div>
              </div>
            </div>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}