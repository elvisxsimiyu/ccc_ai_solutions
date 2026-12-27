import { TextLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { GlobeIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/lib/content";
import { cn } from "@/lib/utils";

import { IndustryVisual } from "./industry-visuals";

export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="bg-canvas py-24 sm:py-28 lg:py-36"
    >
      <Container>
        <SectionHeading
          id="industries-title"
          index="02"
          label="Industries"
          title={
            <>
              Any industry.{" "}
              <em className="text-accent">Your workflow first.</em>
            </>
          }
          description="CCC AI Solutions is an industry-agnostic AI consultancy. Events and hospitality are our initial areas of commercial focus, not exclusive markets. The areas below are illustrative starting points — not an exhaustive list or a claim of prior sector experience."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 lg:mt-16">
          {industries.map((industry, index) => (
            <article
              key={industry.id}
              className={cn(
                "reveal reveal-up group flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-surface transition-colors duration-300 hover:border-line-strong",
                index % 3 === 1 && "reveal-step-2",
                index % 3 === 2 && "reveal-step-3",
              )}
            >
              <div className="relative h-[12rem] overflow-hidden border-b border-line bg-surface-2 px-5 py-5">
                <div
                  aria-hidden="true"
                  className="blueprint-grid-light absolute inset-0 opacity-70"
                />
                <div className="relative h-full w-full">
                  <IndustryVisual kind={industry.id} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex min-h-[3.5rem] flex-wrap content-start items-start gap-x-3 gap-y-2">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-accent">
                    Illustrative area 0{index + 1}
                  </p>
                  {industry.badge ? (
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-accent">
                      {industry.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 text-balance font-display text-[2rem] leading-[1.02] tracking-[-0.02em] text-ink">
                  {industry.name}
                </h3>
                <p className="mt-4 text-[0.925rem] leading-7 text-muted">
                  {industry.description}
                </p>

                <div className="mt-auto pt-7">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.17em] text-muted">
                    Illustrative opportunities
                  </p>
                  <ul className="mt-3.5 space-y-3 border-t border-line pt-4">
                    {industry.focus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[13px] leading-5 text-ink/80"
                      >
                        <span className="mt-[9px] h-px w-3 shrink-0 bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal reveal-soft mt-6 flex flex-col gap-6 rounded-[1.25rem] border border-line bg-surface p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/[0.08] text-accent">
              <GlobeIcon className="size-5" />
            </span>
            <div className="max-w-[48rem]">
              <h3 className="font-display text-[1.9rem] leading-none tracking-[-0.015em] text-ink">
                Your industry isn&apos;t listed?
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                Our method is industry-agnostic, and we welcome conversations
                with organisations in any sector. If your work involves
                repeatable processes, complex handovers or time-sensitive
                service, bring us the workflow — we&apos;ll help you judge
                whether AI is a sensible fit.
              </p>
            </div>
          </div>
          <TextLink
            href="#contact"
            className="shrink-0 self-start pl-[3.75rem] lg:self-center lg:pl-0"
          >
            Talk through your workflow
          </TextLink>
        </div>
      </Container>
    </section>
  );
}
