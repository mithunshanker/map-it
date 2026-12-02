import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-surface py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-slate/20 pb-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <Image
              src="/images/mapit-logo.png"
              alt="MapIt Technologies"
              width={1014}
              height={355}
              className="h-10 w-auto object-contain"
            />
            <p className="mt-3 text-sm leading-relaxed text-slate">
              MapIt Technologies builds custom business websites, staff and
              customer portals, direct ordering apps, and online stores.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate"
            aria-label="Footer navigation"
          >
            <a href="#services" className="transition-colors hover:text-ink">
              Services
            </a>
            <a href="#standards" className="transition-colors hover:text-ink">
              Why MapIt
            </a>
            <a href="#process" className="transition-colors hover:text-ink">
              Process
            </a>
            <a href="#work" className="transition-colors hover:text-ink">
              Client Work
            </a>
            <a href="#clients" className="transition-colors hover:text-ink">
              Testimonials
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate sm:flex-row sm:items-center">
          <p>© 2026 MapIt Technologies. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate">
            Business Websites · Client Portals · Direct Ordering · Online Stores
          </p>
        </div>
      </div>
    </footer>
  );
}
