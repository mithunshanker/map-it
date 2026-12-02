import { Check, Code2, Compass, Globe, ShoppingBag } from "lucide-react";
import { AGENCY_SERVICES, INCLUDED_STANDARDS } from "@/data/projects";

const SERVICE_ICONS: Record<string, typeof Globe> = {
  websites: Globe,
  platforms: Code2,
  ordering: Compass,
  ecommerce: ShoppingBag,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-slate/20 bg-surface py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald">
              <span className="font-mono">01</span>
              <span className="h-px w-6 border-t border-dashed border-emerald" />
              <span>What we build</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Clear solutions built around what your business needs
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate">
            Whether you need a sharp company website or a complete system to
            manage orders, students, or customers, here is what you get.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {AGENCY_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Code2;
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate/20 bg-canvas p-6 transition-colors duration-150 hover:border-slate/45 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate/20 bg-surface text-emerald">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-xs text-slate">
                      {service.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate/15 pt-5">
                    {service.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-lg bg-mint/45 px-3.5 py-2 text-xs font-medium text-ink">
                  Ideal for: {service.idealFor}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-slate/20 bg-canvas p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-ink">
              Included as standard in every MapIt build
            </p>
            <p className="font-mono text-xs text-slate">
              Ready for real customers from day one
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {INCLUDED_STANDARDS.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-slate/15 bg-surface px-3.5 py-3"
              >
                <div className="text-sm font-medium text-ink">{item.name}</div>
                <div className="mt-0.5 text-xs text-slate">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
