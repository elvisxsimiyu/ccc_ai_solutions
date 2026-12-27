import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={cn("size-9 shrink-0", className)}
    >
      <rect width="36" height="36" rx="9.5" fill="var(--mark-bg)" />
      <path
        d="M27.05 10.3A11.5 11.5 0 1 0 27.05 25.7"
        fill="none"
        stroke="var(--mark-ink)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M24.07 12.98A7.5 7.5 0 1 0 24.07 23.02"
        fill="none"
        stroke="var(--mark-ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M21.55 15.26A4.1 4.1 0 1 0 21.55 20.74"
        fill="none"
        stroke="var(--mark-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark />
      <span className="flex flex-col">
        <span
          className={cn(
            "text-[1.2rem] font-extrabold leading-none tracking-[-0.03em]",
            tone === "light" ? "text-paper" : "text-ink",
          )}
        >
          CCC
        </span>
        <span
          className={cn(
            "mt-[0.34rem] font-mono text-[0.56rem] font-medium uppercase leading-none tracking-[0.19em]",
            tone === "light" ? "text-paper/65" : "text-muted",
          )}
        >
          AI Solutions
        </span>
      </span>
    </span>
  );
}
