import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, CalendarClock, ChevronRight, Clock3, CreditCard, GraduationCap, LayoutDashboard, LucideIcon, MapPin, MessageSquareText, Star, UtensilsCrossed, Waves, Workflow } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type PricingPlan = {
  name: string;
  price: string;
  description: string;
  highlight?: boolean;
  benefits: string[];
};

const features: Feature[] = [
  { title: "Live order control", description: "Track every order from placement to kitchen completion with real-time updates.", icon: LayoutDashboard },
  { title: "Smart reservations", description: "Seat guests faster with table-aware booking, waitlists, and peak-time balancing.", icon: CalendarClock },
  { title: "Staff coordination", description: "Assign roles, manage shifts, and keep service teams aligned across every station.", icon: Workflow },
  { title: "Payments & billing", description: "Accept order payments and subscriptions through clean Razorpay-linked flows.", icon: CreditCard },
  { title: "Inventory awareness", description: "Stay ahead of low-stock items and supplier reorders before service slows down.", icon: Waves },
  { title: "Guest intelligence", description: "Use analytics, feedback, and AI-assisted insights to improve the dining experience.", icon: MessageSquareText }
];

const steps = [
  { title: "Set up the restaurant", description: "Create a tenant, add menus, configure tables, and onboard your team in minutes." },
  { title: "Run daily service", description: "Handle orders, reservations, kitchen tickets, and payments from one clear dashboard." },
  { title: "Grow with insights", description: "Review trends, revenue, and operational bottlenecks to improve each location." }
];

const testimonials = [
  {
    name: "Anika Mehta",
    role: "Operations Director, Ember House",
    quote: "RestaurantOS feels like the control plane we always wanted. The experience is polished, fast, and easy for the whole team."
  },
  {
    name: "Rahul Verma",
    role: "Owner, The Copper Table",
    quote: "The dashboard gives us a live pulse on service. Reservations, kitchen, and payments all stay in sync without friction."
  },
  {
    name: "Sara Iyer",
    role: "General Manager, Northlight Dining",
    quote: "Our staff adopted it quickly. The interface is clean, premium, and genuinely helps us move faster during peak hours."
  }
];

const pricing: PricingPlan[] = [
  {
    name: "Starter",
    price: "₹4,999",
    description: "For a single location starting to digitize operations.",
    benefits: ["Core dashboard", "Orders and reservations", "Basic analytics", "Email support"]
  },
  {
    name: "Pro",
    price: "₹12,999",
    description: "For growing restaurants that need full operational clarity.",
    highlight: true,
    benefits: ["Multi-station kitchen view", "Advanced analytics", "Staff roles", "Priority support", "AI menu helper"]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For multi-branch hospitality groups and custom deployments.",
    benefits: ["Multi-tenant scale", "Dedicated onboarding", "Custom integrations", "SLAs and analytics", "Account management"]
  }
];

const faqs = [
  {
    question: "Does RestaurantOS support multiple restaurant locations?",
    answer: "Yes. It is built as a multi-tenant SaaS platform so each restaurant can operate independently while still sharing a central system."
  },
  {
    question: "Can staff use it on phones and tablets?",
    answer: "Absolutely. The interface is mobile-first and fully responsive, so waiters, chefs, and managers can use it anywhere."
  },
  {
    question: "Is payment support included?",
    answer: "Yes. The design accounts for Razorpay-based order payments and subscription billing flows."
  },
  {
    question: "Can I customize the menu and branding?",
    answer: "Yes. Menu items, restaurant branding, and media uploads can be managed centrally per tenant."
  }
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Badge variant="outline" className="mx-auto w-fit">
        {eyebrow}
      </Badge>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/80 p-4 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 sm:p-6">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-orange-500 to-emerald-500 bg-[length:200%_200%] animate-shimmer" />
      <div className="flex items-center gap-2 pb-5">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="rounded-[24px] bg-slate-950 p-5 text-white shadow-soft animate-fade-up dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-300">Tonight's service</p>
                <p className="mt-2 text-3xl font-bold">84% occupied</p>
                <p className="mt-2 text-sm text-slate-400">128 active orders · 18 staff online · 2 urgent alerts</p>
              </div>
              <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-300">
                <UtensilsCrossed className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
              {[
                ["Revenue", "₹84k"],
                ["Prep time", "12m"],
                ["Reservations", "32"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/5 p-3">
                  <p className="text-slate-400">{label}</p>
                  <p className="mt-1 font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] border border-slate-200/70 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 animate-fade-up">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Revenue trend</p>
              <div className="mt-4 h-28 rounded-2xl bg-gradient-to-r from-emerald-100 via-white to-orange-100 dark:from-emerald-500/10 dark:via-white/5 dark:to-orange-500/10" />
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 animate-fade-up" style={{ animationDelay: "120ms" }}>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Kitchen queue</p>
              <div className="mt-4 space-y-3">
                {[
                  ["Butter Garlic Prawns", "4 min"],
                  ["Truffle Mushroom Pasta", "7 min"],
                  ["Paneer Bowl", "2 min"]
                ].map(([item, time]) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 text-sm dark:bg-slate-900/70">
                    <span>{item}</span>
                    <span className="font-medium text-emerald-600">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[24px] border border-slate-200/70 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 animate-fade-up" style={{ animationDelay: "80ms" }}>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Live alerts</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-300">Low stock on basil and truffle oil.</div>
              <div className="rounded-2xl bg-sky-500/10 p-3 text-sm text-sky-700 dark:text-sky-300">Reservation surge at 8 PM.</div>
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 animate-fade-up" style={{ animationDelay: "160ms" }}>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Payments</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 text-sm dark:bg-slate-900/70"><span>Razorpay · UPI</span><span className="font-semibold">₹4,250</span></div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 text-sm dark:bg-slate-900/70"><span>Razorpay · Card</span><span className="font-semibold">₹8,920</span></div>
            </div>
          </div>
          <div className="rounded-[24px] border border-emerald-500/15 bg-emerald-500/10 p-4 shadow-sm animate-float">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300">Premium SaaS</p>
            <p className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">Multi-tenant. Real-time. Elegant.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarketingHomePage() {
  return (
    <main className="overflow-hidden">
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-hero-gradient" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <Badge variant="outline" className="w-fit animate-fade-up">
                Premium restaurant operations platform
              </Badge>
              <div className="space-y-5 animate-fade-up" style={{ animationDelay: "80ms" }}>
                <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-7xl">
                  The elegant command center for modern restaurants.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
                  RestaurantOS brings orders, reservations, tables, staff, billing, and analytics into one premium, real-time SaaS experience designed for multi-location hospitality teams.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row animate-fade-up" style={{ animationDelay: "140ms" }}>
                <Button size="lg" className="group">
                  Get started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button variant="outline" size="lg">Book a demo</Button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 animate-fade-up" style={{ animationDelay: "200ms" }}>
                {[
                  [BadgeCheck, "WCAG-friendly UI"],
                  [MapPin, "Multi-location ready"],
                  [Clock3, "Real-time updates"]
                ].map(([Icon, label]) => (
                  <div key={label as string} className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/70 shadow-sm dark:bg-white/5">
                      <Icon className="h-4 w-4 text-emerald-600" />
                    </span>
                    <span>{label as string}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: "120ms" }}>
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
        <SectionHeading
          eyebrow="Features"
          title="Everything the service team needs, without the noise."
          description="Built for clarity, speed, and operational confidence with a clean, premium interface that scales beautifully across devices."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="group border-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-white/10 animate-fade-up">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-white/40 py-16 dark:bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="A simple workflow from setup to growth."
            description="RestaurantOS removes operational friction with a three-step flow that matches how real restaurants run service."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step.title} className="animate-fade-up border-slate-200/70 dark:border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                      {index + 1}
                    </div>
                    <Badge variant="outline">Step {index + 1}</Badge>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by operators who care about service quality."
          description="Restaurant leaders use RestaurantOS to move faster, reduce chaos, and keep the guest experience premium from open to close."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="animate-fade-up border-slate-200/70 dark:border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-200">“{testimonial.quote}”</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/70 py-16 dark:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Plans that scale from a single restaurant to a full group."
            description="Choose a plan that fits your current operations and upgrade as your service, locations, and analytics needs grow."
          />
          <div className="mt-10 grid gap-5 xl:grid-cols-3">
            {pricing.map((plan) => (
              <Card key={plan.name} className={`relative overflow-hidden border-slate-200/70 dark:border-white/10 ${plan.highlight ? "ring-2 ring-emerald-500/25" : ""} animate-fade-up`}>
                {plan.highlight ? <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-orange-500" /> : null}
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle>{plan.name}</CardTitle>
                      <CardDescription className="mt-2">{plan.description}</CardDescription>
                    </div>
                    {plan.highlight ? <Badge>Most popular</Badge> : null}
                  </div>
                  <div className="pt-3">
                    <span className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white">{plan.price}</span>
                    {plan.price !== "Custom" ? <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">/ month</span> : null}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Separator />
                  <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                    {plan.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3">
                        <BadgeCheck className="h-4 w-4 text-emerald-600" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.highlight ? "default" : "outline"} className="w-full">Select plan</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions teams ask before rolling out RestaurantOS."
          description="A few common answers about deployment, usability, and multi-location support."
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-4">
          {faqs.map((faq) => (
            <Card key={faq.question} className="animate-fade-up border-slate-200/70 dark:border-white/10">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{faq.question}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p>
                  </div>
                  <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-slate-400" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white/70 dark:border-white/10 dark:bg-slate-950/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">RestaurantOS</p>
                <p className="text-lg font-bold text-slate-950 dark:text-white">Premium restaurant operations SaaS</p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              The modern control plane for restaurant teams that want beautiful software, real-time clarity, and a calmer service floor.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ["Product", ["Features", "Pricing", "FAQ"]],
              ["Company", ["About", "Careers", "Contact"]],
              ["Legal", ["Privacy", "Terms", "Cookies"]]
            ].map(([title, items]) => (
              <div key={title as string}>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{title as string}</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {(items as string[]).map((item) => (
                    <li key={item}>
                      <a href="#" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}