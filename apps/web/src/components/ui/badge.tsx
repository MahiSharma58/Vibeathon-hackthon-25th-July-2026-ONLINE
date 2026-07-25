import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "secondary" | "success" | "warning" | "destructive" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  secondary: "bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300",
  success: "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-300",
  warning: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  destructive: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300",
  outline: "border border-slate-200 bg-white/70 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tracking-wide", variantClasses[variant], className)} {...props} />;
}