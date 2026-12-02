const STEPS = [
  {
    step: "01",
    title: "Understand your business",
    detail:
      "We learn how your team works today and spot where spreadsheets, phone calls, or manual order steps are slowing things down.",
    output: "Clear project plan",
  },
  {
    step: "02",
    title: "Design the look & flow",
    detail:
      "You see clean, easy-to-follow layouts showing how your website, portal, or store will look and feel on phones and laptops.",
    output: "Visual layout preview",
  },
  {
    step: "03",
    title: "Build & test every step",
    detail:
      "We build your pages, logins, payment checkout, and tracking, then test everything thoroughly before customers use it.",
    output: "Working preview link",
  },
  {
    step: "04",
    title: "Launch & full handover",
    detail:
      "Your website goes live smoothly on fast hosting, with everything set up cleanly under your own business accounts.",
    output: "Live website you own",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-slate/20 bg-ink bg-route-grid-dark py-20 text-canvas md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-medium text-mint">
              <span className="font-mono">03</span>
              <span className="h-px w-6 border-t border-dashed border-mint" />
              <span>How we work</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-canvas sm:text-4xl">
              From your idea to a live website in four clear steps
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-mint/80">
            No confusing jargon or surprise delays—you see steady progress from
            the first plan to launch day.
          </p>
        </div>

        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute top-7 right-10 left-10 hidden border-t-2 border-dashed border-mint/35 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-2xl border border-mint/20 bg-ink p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-mono text-sm font-medium ${
                        idx === STEPS.length - 1
                          ? "bg-emerald text-canvas"
                          : "border border-mint/35 bg-ink text-mint"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="font-mono text-[11px] text-mint/70">
                      Step {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-canvas">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mint/80">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-mint/15 pt-4 font-mono text-xs text-mint">
                  You get: {item.output}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
