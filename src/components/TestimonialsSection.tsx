import { PROJECTS } from "@/data/projects";

export function TestimonialsSection() {
  const testimonials = PROJECTS.filter((project) => project.testimonial);

  return (
    <section
      id="clients"
      className="border-b border-slate/20 bg-canvas py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald">
            <span className="font-mono">05</span>
            <span className="h-px w-6 border-t border-dashed border-emerald" />
            <span>Client testimonials</span>
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            What business owners say after launching with us
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((project) => {
            if (!project.testimonial) return null;
            const initials = project.testimonial.author
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <figure
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate/20 bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-emerald">
                      {project.client}
                    </span>
                    <span className="text-xs text-slate">
                      {project.deliveryHighlight}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink">
                    &ldquo;{project.testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate/15 pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-semibold text-ink">
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-ink">
                      {project.testimonial.author}
                    </div>
                    <div className="text-xs text-slate">
                      {project.testimonial.role}
                    </div>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
