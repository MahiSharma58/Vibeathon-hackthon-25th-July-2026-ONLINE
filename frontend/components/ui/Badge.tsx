import { clsx } from "@/lib/clsx";

const tones = {
  saffron: "bg-saffron/15 text-saffron border-saffron/30",
  cardamom: "bg-cardamom/15 text-cardamom border-cardamom/30",
  chili: "bg-chili/15 text-chili border-chili/30",
  neutral: "bg-[color:var(--bg-elevated)] text-muted border-hairline",
};

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof tones; children: React.ReactNode }) {
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", tones[tone])}>
      {children}
    </span>
  );
}
