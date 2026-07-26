const demoTickets = [
  { table: "T4", dish: "Butter Chicken", mins: 6 },
  { table: "T2", dish: "Paneer Tikka", mins: 2 },
  { table: "T7", dish: "Veg Biryani", mins: 11 },
  { table: "T1", dish: "Dal Makhani", mins: 4 },
  { table: "T5", dish: "Fish Curry", mins: 14 },
  { table: "T3", dish: "Seekh Kebab", mins: 3 },
];

function Ticket({ table, dish, mins }: { table: string; dish: string; mins: number }) {
  const urgent = mins >= 10;
  return (
    <div className="glass-card flex shrink-0 items-center gap-3 rounded-xl2 px-4 py-3 mx-2">
      <span className="font-mono text-xs text-muted">{table}</span>
      <span className="text-sm font-medium">{dish}</span>
      <span className={`ml-2 h-1.5 w-1.5 rounded-full ${urgent ? "bg-chili animate-pulseDot" : "bg-cardamom"}`} />
      <span className={`font-mono text-xs ${urgent ? "text-chili" : "text-muted"}`}>{mins}m</span>
    </div>
  );
}

export function TicketRail() {
  const items = [...demoTickets, ...demoTickets];
  return (
    <div className="relative overflow-hidden py-2" role="presentation" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--bg)] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--bg)] to-transparent z-10" />
      <div className="flex w-max motion-safe:animate-ticker motion-reduce:animate-none">
        {items.map((t, i) => (
          <Ticket key={i} {...t} />
        ))}
      </div>
    </div>
  );
}
