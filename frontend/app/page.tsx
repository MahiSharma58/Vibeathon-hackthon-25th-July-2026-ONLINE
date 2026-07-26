import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { TicketRail } from "@/components/TicketRail";

const roles = [
  { name: "Customer", desc: "Scan, order, and ask the AI waiter what's diabetic-friendly or under ₹300.", href: "/menu/spice-route" },
  { name: "Waiter", desc: "See assigned tables, ready dishes, and call/water/bill requests the instant they fire.", href: "/waiter" },
  { name: "Chef", desc: "A live kitchen board that ranks tickets by real wait time, not just order sequence.", href: "/kitchen" },
  { name: "Manager / Owner", desc: "Revenue, peak hours, top dishes, and a daily AI business report in one view.", href: "/manager" },
  { name: "Super Admin", desc: "Platform-wide view across every restaurant running on IntelliDine.", href: "/admin" },
];

const pillars = [
  { title: "Live kitchen intelligence", desc: "Every ticket is scored on wait time and prep time, so the board tells the chef what to fire next — not just what came in first." },
  { title: "Inventory that predicts, not just tracks", desc: "Stock levels project forward to tomorrow, next week, and next month, flagging reorders before a dish goes unavailable." },
  { title: "An AI waiter that understands constraints", desc: "\"I'm diabetic\", \"under ₹300\", \"less spicy\" — the AI reads real menu data and recommends accordingly." },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-5 md:px-10">
        <span className="font-display text-lg tracking-tight">IntelliDine <span className="text-saffron">AI</span></span>
        <nav className="flex items-center gap-3">
          <Link href="/login"><Button variant="ghost" size="sm">Log in</Button></Link>
          <Link href="/signup"><Button size="sm">Get started</Button></Link>
        </nav>
      </header>

      <section className="px-6 md:px-10 pt-10 pb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-saffron mb-4">Restaurant Operating System</p>
        <h1 className="font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
          Not a delivery app. The nervous system of your restaurant.
        </h1>
        <p className="text-muted max-w-xl mt-5 text-base md:text-lg">
          IntelliDine AI connects the front of house, the kitchen, and the owner's dashboard —
          so a delayed dish, a low ingredient, and a slow table all surface the moment they happen, not at closing time.
        </p>
        <div className="flex gap-3 mt-8">
          <Link href="/signup"><Button>Start free trial</Button></Link>
          <Link href="/menu/spice-route"><Button variant="outline">View demo menu</Button></Link>
        </div>
      </section>

      <section className="mt-4 mb-14">
        <TicketRail />
      </section>

      <section className="px-6 md:px-10 py-14 border-t border-hairline">
        <h2 className="font-display text-2xl md:text-3xl mb-8">Built around how a kitchen actually runs</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p) => (
            <div key={p.title} className="glass-card rounded-xl2 p-6">
              <h3 className="font-display text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 py-14 border-t border-hairline">
        <h2 className="font-display text-2xl md:text-3xl mb-8">One platform, every role</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {roles.map((r) => (
            <Link key={r.name} href={r.href} className="glass-card rounded-xl2 p-6 block hover:border-saffron/40 transition-colors">
              <h3 className="font-display text-lg mb-2">{r.name}</h3>
              <p className="text-sm text-muted leading-relaxed">{r.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="px-6 md:px-10 py-10 border-t border-hairline text-xs text-muted flex justify-between">
        <span>IntelliDine AI — hackathon build</span>
        <span>Demo restaurant: Spice Route</span>
      </footer>
    </main>
  );
}
