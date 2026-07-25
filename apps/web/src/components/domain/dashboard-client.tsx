"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  ChefHat,
  CircleCheckBig,
  Clock3,
  CreditCard,
  Flame,
  LayoutGrid,
  MailWarning,
  Salad,
  ShoppingBag,
  Sparkles,
  Table2,
  TimerReset,
  TriangleAlert,
  Users
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const overviewMetrics = [
  { label: "Revenue today", value: "₹84,320", change: "+18.4%", positive: true, icon: CreditCard, accent: "from-emerald-500/20 to-emerald-500/5" },
  { label: "Active orders", value: "128", change: "+9.1%", positive: true, icon: ShoppingBag, accent: "from-orange-500/20 to-orange-500/5" },
  { label: "Tables occupied", value: "42/50", change: "84%", positive: true, icon: Table2, accent: "from-sky-500/20 to-sky-500/5" },
  { label: "Avg prep time", value: "12m 24s", change: "-6.2%", positive: true, icon: TimerReset, accent: "from-violet-500/20 to-violet-500/5" }
];

const revenueData = [
  { day: "Mon", revenue: 24500, orders: 58 },
  { day: "Tue", revenue: 28000, orders: 64 },
  { day: "Wed", revenue: 31800, orders: 69 },
  { day: "Thu", revenue: 36600, orders: 78 },
  { day: "Fri", revenue: 42900, orders: 91 },
  { day: "Sat", revenue: 48300, orders: 105 },
  { day: "Sun", revenue: 39200, orders: 83 }
];

const hourlyOrders = [
  { hour: "10 AM", value: 18 },
  { hour: "12 PM", value: 34 },
  { hour: "2 PM", value: 26 },
  { hour: "4 PM", value: 15 },
  { hour: "6 PM", value: 42 },
  { hour: "8 PM", value: 52 },
  { hour: "10 PM", value: 21 }
];

const kitchenQueue = [
  { ticket: "#A-214", item: "Butter Garlic Prawns", station: "Grill", eta: "4 min", status: "Preparing" },
  { ticket: "#A-215", item: "Truffle Mushroom Pasta", station: "Pasta", eta: "7 min", status: "Ready" },
  { ticket: "#A-216", item: "Smoked Paneer Bowl", station: "Hot Pass", eta: "2 min", status: "Priority" }
];

const reservations = [
  { name: "Aarav & Party", time: "7:30 PM", guests: 6, table: "T-12", status: "Confirmed" },
  { name: "Mira Shah", time: "8:00 PM", guests: 2, table: "T-03", status: "Waiting" },
  { name: "Corporate Dinner", time: "8:45 PM", guests: 14, table: "Private", status: "VIP" }
];

const topDishes = [
  { name: "Fire-Roasted Burrata", revenue: 28900, share: 26 },
  { name: "Maple Chili Paneer", revenue: 25100, share: 22 },
  { name: "Butter Garlic Prawns", revenue: 19800, share: 17 },
  { name: "Truffle Mushroom Pasta", revenue: 16750, share: 15 }
];

const paymentFeed = [
  { method: "Razorpay · UPI", amount: "₹4,250", time: "2 min ago", status: "Paid" },
  { method: "Razorpay · Card", amount: "₹8,920", time: "8 min ago", status: "Authorized" },
  { method: "Cash", amount: "₹1,680", time: "11 min ago", status: "Settled" }
];

const donutData = [
  { name: "Dine-in", value: 58, color: "#10B981" },
  { name: "Takeaway", value: 24, color: "#F97316" },
  { name: "Delivery", value: 18, color: "#60A5FA" }
];

function CurrencyTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/80 bg-white px-4 py-3 text-sm shadow-soft dark:border-white/10 dark:bg-slate-950">
      <p className="font-semibold text-slate-950 dark:text-white">{label}</p>
      <p className="mt-1 text-slate-600 dark:text-slate-300">Revenue: <span className="font-semibold text-emerald-600">₹{payload[0].value.toLocaleString()}</span></p>
    </div>
  );
}

function CompactTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/80 bg-white px-4 py-3 text-sm shadow-soft dark:border-white/10 dark:bg-slate-950">
      <p className="font-semibold text-slate-950 dark:text-white">{label}</p>
      <p className="mt-1 text-slate-600 dark:text-slate-300">Orders: <span className="font-semibold text-orange-500">{payload[0].value}</span></p>
    </div>
  );
}

export function DashboardClient() {
  return (
    <div className="space-y-6 pb-8">
      <section className="glass rounded-[32px] border border-white/70 p-6 shadow-soft dark:border-white/10 md:p-8">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl space-y-5">
            <Badge variant="outline" className="w-fit">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Live restaurant command center
            </Badge>
            <div className="space-y-3">
              <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
                Run every restaurant moment from one elegant, real-time control surface.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                RestaurantOS keeps orders, reservations, payments, inventory, and kitchen activity in sync with a premium, operator-first workflow.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button>Open kitchen board</Button>
              <Button variant="outline">Create reservation</Button>
              <Button variant="ghost">View full analytics</Button>
            </div>
          </div>

          <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:w-[420px] xl:grid-cols-1">
            <div className="rounded-[24px] border border-emerald-500/15 bg-white/80 p-4 shadow-soft dark:bg-slate-950/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Kitchen SLA</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">96.2%</p>
                </div>
                <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600">
                  <ChefHat className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full w-[96%] rounded-full bg-emerald-500" />
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">On-time ticket completion across all stations.</p>
            </div>

            <div className="rounded-[24px] border border-orange-500/15 bg-white/80 p-4 shadow-soft dark:bg-slate-950/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Today’s issues</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">2 flagged</p>
                </div>
                <div className="rounded-2xl bg-orange-500/10 p-3 text-orange-600">
                  <TriangleAlert className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Badge variant="warning">Low stock</Badge>
                <Badge variant="secondary">Delayed prep</Badge>
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Two menu items need review before the dinner rush.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="overflow-hidden bg-white/75">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{metric.label}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{metric.value}</p>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                      {metric.positive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                      {metric.change}
                    </div>
                  </div>
                  <div className={`rounded-[20px] bg-gradient-to-br ${metric.accent} p-3 text-slate-900 shadow-sm dark:text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>Revenue and order flow</CardTitle>
              <CardDescription>Track weekly revenue momentum and completed orders.</CardDescription>
            </div>
            <Badge variant="success">Live updated</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.32} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(148, 163, 184, 0.18)" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} width={42} tickFormatter={(value) => `₹${value / 1000}k`} />
                  <Tooltip content={<CurrencyTooltip />} />
                  <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} fill="url(#revenueGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order distribution</CardTitle>
            <CardDescription>What guests are ordering across channels.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Pie data={donutData} dataKey="value" nameKey="name" innerRadius={64} outerRadius={92} paddingAngle={3}>
                    {donutData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend verticalAlign="bottom" height={24} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <Separator className="my-4" />

            <div className="space-y-3">
              {donutData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-medium text-slate-700 dark:text-slate-300">{item.name}</span>
                  </div>
                  <span className="font-semibold text-slate-950 dark:text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Peak hours</CardTitle>
            <CardDescription>Order inflow by time of day.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyOrders} margin={{ top: 12, right: 0, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(148, 163, 184, 0.18)" />
                  <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <Tooltip content={<CompactTooltip />} />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#F97316" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Kitchen queue</CardTitle>
              <CardDescription>Live station progress and priority items.</CardDescription>
            </div>
            <Badge variant="success">3 tickets live</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {kitchenQueue.map((ticket, index) => (
              <div key={ticket.ticket} className="rounded-[20px] border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-white/5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">{ticket.item}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{ticket.ticket} · {ticket.station}</p>
                  </div>
                  <Badge variant={index === 2 ? "secondary" : index === 1 ? "success" : "warning"}>{ticket.status}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" /> ETA {ticket.eta}</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-600"><CircleCheckBig className="h-3.5 w-3.5" /> Station updated</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Operations alerts</CardTitle>
              <CardDescription>Inventory, staffing, and guest experience signals.</CardDescription>
            </div>
            <Badge variant="warning">2 actions</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[20px] border border-amber-500/15 bg-amber-500/10 p-4">
              <div className="flex items-start gap-3">
                <MailWarning className="mt-0.5 h-5 w-5 text-amber-600" />
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">Low stock on basil and truffle oil</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Reorder threshold reached for 2 ingredients.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[20px] border border-sky-500/15 bg-sky-500/10 p-4">
              <div className="flex items-start gap-3">
                <Bell className="mt-0.5 h-5 w-5 text-sky-600" />
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">Reservation surge at 8 PM</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Add one waiter and one runner to cover the peak.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Reservations timeline</CardTitle>
              <CardDescription>Upcoming guests and seating plan for tonight.</CardDescription>
            </div>
            <Badge variant="secondary">Peak service</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {reservations.map((reservation, index) => (
              <div key={reservation.name} className="flex flex-col gap-3 rounded-[20px] border border-slate-200/70 bg-white/70 p-4 shadow-sm dark:border-slate-800 dark:bg-white/5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-950 dark:text-white">{reservation.name}</p>
                    <Badge variant={index === 2 ? "default" : index === 1 ? "warning" : "success"}>{reservation.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{reservation.guests} guests · Table {reservation.table}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">{reservation.time}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Tonight</p>
                  </div>
                  <Button variant="outline" size="sm">Open</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top performing dishes</CardTitle>
            <CardDescription>Best sellers by revenue and share of total orders.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topDishes.map((dish) => (
              <div key={dish.name} className="space-y-2 rounded-[20px] border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-white/5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{dish.name}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">₹{dish.revenue.toLocaleString()} revenue</p>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-600">{dish.share}%</div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-orange-500" style={{ width: `${dish.share * 3}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Recent payments</CardTitle>
            <CardDescription>Payment state synced with Razorpay and manual settlement flows.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {paymentFeed.map((payment) => (
              <div key={payment.time + payment.amount} className="flex items-center justify-between gap-4 rounded-[20px] border border-slate-200/70 bg-white/70 p-4 dark:border-slate-800 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{payment.method}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{payment.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-slate-950 dark:text-white">{payment.amount}</p>
                  <Badge variant={payment.status === "Paid" ? "success" : payment.status === "Authorized" ? "warning" : "outline"} className="mt-2">
                    {payment.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Staff snapshot</CardTitle>
            <CardDescription>Operating team health and role balance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-[20px] bg-slate-50/80 p-4 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-sky-500/10 p-3 text-sky-600"><Users className="h-5 w-5" /></div>
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">18 on shift</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Including 4 managers</p>
                </div>
              </div>
              <Badge variant="success">Healthy</Badge>
            </div>

            <div className="flex items-center justify-between rounded-[20px] bg-slate-50/80 p-4 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-orange-500/10 p-3 text-orange-600"><Flame className="h-5 w-5" /></div>
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">Kitchen load</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">High until 9:15 PM</p>
                </div>
              </div>
              <Badge variant="warning">Busy</Badge>
            </div>

            <div className="flex items-center justify-between rounded-[20px] bg-slate-50/80 p-4 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600"><LayoutGrid className="h-5 w-5" /></div>
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">Table readiness</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">7 tables cleaned in last cycle</p>
                </div>
              </div>
              <Badge variant="success">Ready</Badge>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}