import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { approach, principles } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      data-tone="dark"
      className="bg-panel py-24 text-paper sm:py-28 lg:py-36"
    >
      <Container>
        <SectionHeading
          id="approach-title"
          index="03"
          label="Our approach"
          title={
            <>
              A clear way from <em className="text-accent">idea to impact.</em>
            </>
          }
          description="No leap of faith. Each phase has a clear purpose, and each one gives you something useful to review before moving on."
        />

        <ol className="mt-12 grid border-t border-paper/12 lg:mt-16 lg:grid-cols-4 lg:border-b">
          {approach.map((phase, index) => (
            <li
              key={phase.title}
              className={cn(
                "reveal reveal-up group relative border-b border-paper/12 py-8 last:border-b-0 lg:border-b-0 lg:border-r lg:px-7 lg:py-10 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0",
                index % 3 === 1 && "reveal-step-2",
                index % 3 === 2 && "reveal-step-3",
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-5 select-none font-display text-[5.5rem] leading-none text-paper/[0.045] lg:right-7 lg:top-5 lg:group-last:right-0"
              >
                0{index + 1}
              </span>

              <div className="relative flex items-center gap-3.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-teal-soft/45 font-mono text-[10px] tracking-[0.08em] text-teal-soft transition-colors duration-300 group-hover:bg-teal-soft group-hover:text-navy">
                  0{index + 1}
                </span>
                <span className="h-px flex-1 bg-paper/10" />
              </div>

              <h3 className="relative mt-9 font-display text-[3rem] leading-none tracking-[-0.02em] text-paper">
                {phase.title}
              </h3>
              <p className="relative mt-2.5 text-sm font-semibold tracking-[-0.01em] text-teal-soft">
                {phase.lead}
              </p>
              <p className="relative mt-4 text-[0.925rem] leading-7 text-paper/70">
                {phase.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="reveal reveal-soft mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-paper/10 pt-6 lg:border-t-0 lg:pt-0">
          {principles.map((principle) => (
            <span
              key={principle}
              className="inline-flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-paper/60"
            >
              <span className="size-1 shrink-0 rounded-full bg-teal-soft" />
              {principle}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
