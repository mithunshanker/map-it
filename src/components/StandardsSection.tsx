import { AGENCY_PILLARS } from "@/data/projects";

export function StandardsSection() {
  return (
    <section
      id="standards"
      className="border-b border-slate/20 bg-canvas py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald">
              <span className="font-mono">02</span>
              <span className="h-px w-6 border-t border-dashed border-emerald" />
              <span>Why MapIt Technologies</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Built for real daily use, not just launch day
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Many websites look fine in screenshots but slow down or break when
              real customers and staff start using them. We build reliable tools
              your business can depend on every day.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {AGENCY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-2xl border border-slate/20 bg-surface p-6"
              >
                <span className="inline-flex rounded-md bg-mint/50 px-2.5 py-1 font-mono text-xs font-medium text-ink">
                  {pillar.code}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
