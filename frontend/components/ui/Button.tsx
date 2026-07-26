import { ButtonHTMLAttributes, forwardRef } from "react";
import { clsx } from "@/lib/clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed",
          size === "md" ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs",
          variant === "primary" && "bg-saffron text-ink hover:bg-saffron-dim active:scale-[0.98]",
          variant === "outline" && "border border-hairline hover:bg-[color:var(--bg-elevated)]",
          variant === "ghost" && "hover:bg-[color:var(--bg-elevated)]",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
