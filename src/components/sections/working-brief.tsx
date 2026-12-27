import type { CSSProperties } from "react";

import { approach } from "@/lib/content";

export function WorkingBrief() {
  return (
    <aside
      aria-labelledby="brief-title"
      data-tone="dark"
      className="relative isolate overflow-hidden rounded-[1.75rem] border border-paper/10 bg-panel p-6 text-paper shadow-[0_28px_70px_-38px_rgba(11,31,44,0.55)] sm:p-8 xl:p-8"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 -z-10 opacity-70"
      />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-paper/10 pb-5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-paper/55">
        <span>The working brief</span>
        <span className="whitespace-nowrap text-teal-soft">CCC / 001</span>
      </div>

      <div className="mt-7 grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-10 xl:block">
        <div>
          <h2
            id="brief-title"
            className="font-display text-[2.5rem] leading-[0.98] tracking-[-0.02em] text-balance text-paper sm:text-[2.8rem] xl:text-[2.55rem]"
          >
            From first question to{" "}
            <em className="text-teal-soft">working system.</em>
          </h2>
          <p className="mt-4 hidden max-w-[18rem] text-sm leading-6 text-paper/65 md:block xl:hidden">
            Four clear phases. One practical direction.
          </p>
        </div>

        <div className="md:pt-1 xl:mt-7 xl:pt-0">
          <ol className="border-t border-paper/10">
            {approach.map((phase, index) => (
              <li
                key={phase.title}
                className="brief-step flex items-baseline justify-between gap-4 border-b border-paper/10 py-3.5"
                style={
                  {
                    "--step-delay": `${index * 2.4}s`,
                  } as CSSProperties
                }
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="brief-step-index font-mono text-[10px] tracking-[0.12em] text-teal-soft">
                    0{index + 1}
                  </span>
                  <span className="brief-step-label text-[13.5px] font-semibold tracking-[-0.01em] text-paper">
                    {phase.title}
                  </span>
                </span>
                <span className="text-right text-xs leading-5 text-paper/60">
                  {phase.brief}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-teal-soft" />
            <p className="text-[12.5px] leading-5 text-paper/70">
              <span className="mb-1 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-teal-soft">
                Working principle
              </span>
              Useful first. Complex only when it earns its place.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
