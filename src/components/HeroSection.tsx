"use client";

import { useState } from "react";
import { ArrowRight, Check, Globe, Layers, ShieldCheck, ShoppingBag } from "lucide-react";

const BLUEPRINTS = [
  {
    id: "websites",
    tab: "Websites",
    title: "What you get with a Business Website",
    summary:
      "A custom-built website that makes a strong first impression and clearly explains why customers should choose you.",
    layers: [
      {
        label: "Look & Brand",
        value: "Custom layout designed around your logo and brand colors",
        icon: Globe,
      },
      {
        label: "Mobile Ready",
        value: "Looks clean and loads fast on every phone, tablet, and laptop",
        icon: Layers,
      },
      {
        label: "Easy Discovery",
        value: "Structured cleanly so Google and new visitors understand you fast",
        icon: ShieldCheck,
      },
    ],
    deliverables: [
      "No generic templates",
      "Fast mobile loading",
      "100% yours to own",
    ],
  },
  {
    id: "portals",
    tab: "Portals",
    title: "What you get with a Client or Staff Portal",
    summary:
      "One organized system where your team and customers log in for live updates—ending messy spreadsheets.",
    layers: [
      {
        label: "Private Logins",
        value: "Separate views for owners, staff members, and customers or parents",
        icon: ShieldCheck,
      },
      {
        label: "Live Records",
        value: "Attendance, fees, orders, or bookings updated in one shared place",
        icon: Layers,
      },
      {
        label: "Mobile App Option",
        value: "Companion phone app with instant alerts for important updates",
        icon: Globe,
      },
    ],
    deliverables: [
      "Replaces Excel sheets",
      "Fewer support calls",
      "Safe customer records",
    ],
  },
  {
    id: "ordering",
    tab: "Ordering",
    title: "What you get with Direct Ordering",
    summary:
      "Your own branded ordering website so customers order straight from you without heavy app commissions.",
    layers: [
      {
        label: "Customer Menu",
        value: "Simple mobile menu customers can save onto their phone screen",
        icon: Globe,
      },
      {
        label: "Kitchen & Dispatch",
        value: "Live order screen for your staff and clear tracking for riders",
        icon: Layers,
      },
      {
        label: "Better Margins",
        value: "Keep 100% of every order instead of paying marketplace fees",
        icon: ShoppingBag,
      },
    ],
    deliverables: [
      "0% app commissions",
      "Live order status",
      "Zone-based delivery",
    ],
  },
  {
    id: "commerce",
    tab: "Stores",
    title: "What you get with an Online Store",
    summary:
      "A complete online shop set up to make browsing simple, checkout smooth, and shipping automatic.",
    layers: [
      {
        label: "Storefront",
        value: "Clear product pages built to turn visitors into buyers",
        icon: ShoppingBag,
      },
      {
        label: "Smooth Checkout",
        value: "Trusted online payments and automatic delivery fee rules",
        icon: ShieldCheck,
      },
      {
        label: "Tested to Sell",
        value: "Buying flows already proven on real live stores",
        icon: Layers,
      },
    ],
    deliverables: [
      "Cards, UPI & Wallets",
      "Automated shipping",
      "Built for repeat buyers",
    ],
  },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState(BLUEPRINTS[0].id);
  const current =
    BLUEPRINTS.find((item) => item.id === activeTab) ?? BLUEPRINTS[0];

  return (
    <section
      id="top"
      className="relative border-b border-slate/20 bg-canvas bg-route-grid"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate/25 bg-surface px-3.5 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-emerald"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-slate">
                MapIt Technologies · Websites &amp; Business Systems
              </span>
            </div>

            <h1 className="text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              Websites and online systems built to run your business
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
              MapIt Technologies designs and builds custom business websites,
              staff and customer portals, direct ordering apps, and online
              stores—tailored to what your business actually needs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-emerald px-6 py-3.5 text-sm font-medium text-canvas transition-colors duration-150 hover:bg-emerald-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
              >
                See what you get
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-slate/30 bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink/60"
              >
                View client results
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate/20 pt-6">
              <div>
                <div className="font-mono text-lg font-medium text-ink tabular-nums">
                  100%
                </div>
                <div className="mt-0.5 text-xs text-slate">
                  Owned by your business
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-medium text-ink tabular-nums">
                  Web + App
                </div>
                <div className="mt-0.5 text-xs text-slate">
                  Works on every screen
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-medium text-ink tabular-nums">
                  Custom
                </div>
                <div className="mt-0.5 text-xs text-slate">
                  Built around your work
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate/25 bg-surface p-4 shadow-[0_12px_36px_rgba(0,0,0,0.06)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate/15 pb-4">
                <div>
                  <p className="font-mono text-[11px] text-slate">
                    Choose a solution
                  </p>
                  <h2 className="mt-0.5 text-base font-semibold text-ink">
                    See what your business receives
                  </h2>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {BLUEPRINTS.map((item) => {
                    const active = item.id === activeTab;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                          active
                            ? "bg-ink text-canvas"
                            : "bg-canvas text-slate hover:text-ink"
                        }`}
                      >
                        {item.tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">
                  {current.summary}
                </p>

                <div className="relative mt-6 space-y-3">
                  <div
                    className="pointer-events-none absolute top-6 bottom-6 left-5 border-l-2 border-dashed border-emerald/40"
                    aria-hidden="true"
                  />

                  {current.layers.map((layer) => {
                    const Icon = layer.icon;
                    return (
                      <div
                        key={layer.label}
                        className="relative flex items-start gap-4 rounded-xl border border-slate/15 bg-canvas p-3.5"
                      >
                        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate/20 bg-surface text-emerald">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <div>
                          <p className="font-mono text-[11px] font-medium text-slate">
                            {layer.label}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-ink">
                            {layer.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate/15 pt-4">
                  {current.deliverables.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-md bg-mint/45 px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald" strokeWidth={2} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
