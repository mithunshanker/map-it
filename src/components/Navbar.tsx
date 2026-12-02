"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why MapIt", href: "#standards" },
  { label: "Process", href: "#process" },
  { label: "Client Work", href: "#work" },
  { label: "Testimonials", href: "#clients" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate/20 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link
          href="#top"
          className="flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald"
          aria-label="MapIt Technologies home"
        >
          <Image
            src="/images/mapit-logo.png"
            alt="MapIt Technologies"
            width={1014}
            height={355}
            priority
            className="h-9 w-auto sm:h-11 object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate transition-colors duration-150 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-[10px] bg-emerald px-5 py-2.5 text-sm font-medium text-canvas transition-colors duration-150 hover:bg-emerald-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
          >
            Proven work
            <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-slate/25 bg-surface text-ink transition-colors duration-150 hover:border-slate/50 md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate/20 bg-surface px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-base font-medium text-slate transition-colors duration-150 hover:bg-canvas hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
