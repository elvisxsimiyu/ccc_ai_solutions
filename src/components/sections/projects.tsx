import { Container } from "@/components/ui/container";
import { InfoIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { demonstrations } from "@/lib/content";
import { cn } from "@/lib/utils";

import { ProjectSketch } from "./project-sketches";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-canvas py-24 sm:py-28 lg:py-36"
    >
      <Container>
        <SectionHeading
          id="projects-title"
          index="04"
          label="Demonstration projects"
          title={
            <>
              Practical thinking,{" "}
              <em className="text-accent">shown in the open.</em>
            </>
          }
          description="This is where our demonstration projects will live: focused workflows that show how our thinking becomes a working system. Each will be clearly labelled as a CCC AI Solutions concept — never client work — with its scope, decisions and limits made clear."
        />

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
          {demonstrations.map((demo, index) => (
            <article
              key={demo.from}
              className={cn(
                "reveal reveal-up group flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-surface transition-colors duration-300 hover:border-line-strong",
                index === 1 && "reveal-step-2",
                index === 2 && "reveal-step-3",
              )}
            >
              <div className="relative h-[14.5rem] overflow-hidden border-b border-line bg-surface-2 p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="blueprint-grid-light absolute inset-0 opacity-70"
                />
                <div className="relative h-full w-full">
                  <ProjectSketch kind={demo.sketch} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent/[0.08] px-3 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] text-accent">
                    Demonstration 0{index + 1}
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] text-muted">
                    Concept brief · Planned
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[2.15rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[2.25rem]">
                  <span className="block">{demo.from}</span>
                  <span className="mt-1 block">
                    <span
                      aria-hidden="true"
                      className="mr-2 inline-block font-sans text-[0.62em] leading-none text-accent"
                    >
                      →
                    </span>
                    <span className="sr-only">to </span>
                    {demo.to}
                  </span>
                </h3>

                <p className="mt-4 text-[0.95rem] leading-7 text-muted">
                  {demo.description}
                </p>

                <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1.5 border-t border-line pt-5 font-mono text-[9.5px] font-medium uppercase tracking-[0.13em] text-muted">
                  {demo.tags.map((tag, tagIndex) => (
                    <li key={tag} className="flex items-center gap-3 leading-5">
                      {tagIndex > 0 ? (
                        <span
                          aria-hidden="true"
                          className="size-1 shrink-0 rounded-full bg-line-strong"
                        />
                      ) : null}
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal reveal-soft mt-6 flex flex-col gap-4 rounded-[1.25rem] border border-line bg-surface px-6 py-5 sm:flex-row sm:items-start sm:gap-4 sm:px-7">
          <InfoIcon className="mt-0.5 size-5 shrink-0 text-accent" />
          <p className="max-w-[67rem] text-sm leading-6 text-muted">
            <span className="font-semibold text-ink">
              A note on what these are.
            </span>{" "}
            The cards above are planned concept briefs, not completed
            projects, client engagements or evidence of results. Walkthroughs
            will be published here only when there is something real to show.
          </p>
        </div>
      </Container>
    </section>
  );
}
