import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  description: ReactNode;
};

export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-8">
        <p className="reveal reveal-soft font-mono text-[11px] font-medium uppercase tracking-[0.19em] text-muted">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="mx-2.5 opacity-40">
            /
          </span>
          <span>{label}</span>
        </p>
        <h2
          id={id}
          className="reveal reveal-up mt-5 max-w-[16ch] text-balance font-display text-[clamp(3.15rem,6.4vw,5.5rem)] leading-[0.93] tracking-[-0.025em] text-ink"
        >
          {title}
        </h2>
      </div>
      <div className="reveal reveal-soft max-w-[31rem] text-[0.98rem] leading-7 text-muted lg:col-span-4 lg:justify-self-end">
        {description}
      </div>
    </div>
  );
}
