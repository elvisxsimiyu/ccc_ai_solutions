type HeroOrbitProps = {
  className?: string;
};

export function HeroOrbit({ className }: HeroOrbitProps) {
  return (
    <svg
      viewBox="0 0 620 600"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M498.4 168.08A230 230 0 1 0 498.4 431.92"
        stroke="var(--art-ink)"
        strokeOpacity=".15"
        strokeWidth="1.4"
      />
      <path
        d="M454.2 199.05A176 176 0 1 0 454.2 400.95"
        stroke="var(--art-ink)"
        strokeOpacity=".12"
        strokeWidth="1.4"
      />
      <path
        d="M409.9 230.02A122 122 0 1 0 409.9 369.98"
        stroke="var(--art-accent)"
        strokeOpacity=".5"
        strokeWidth="1.8"
      />
      <path
        d="M498.4 168.08A230 230 0 1 0 498.4 431.92"
        stroke="var(--art-accent)"
        strokeOpacity=".6"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="hero-orbit-dash"
      />

      <circle cx="310" cy="300" r="7" fill="var(--art-accent)" fillOpacity=".35" />
      <circle cx="310" cy="300" r="2.8" fill="var(--art-card)" />

      <g className="hero-orbit-dot">
        <circle
          cx="310"
          cy="70"
          r="11"
          stroke="var(--art-accent)"
          strokeOpacity=".28"
          strokeWidth="1.5"
        />
        <circle cx="310" cy="70" r="4.5" fill="var(--art-accent)" />
      </g>

      <g className="hero-orbit-dot-reverse">
        <circle cx="310" cy="124" r="3" fill="var(--art-ink)" fillOpacity=".55" />
      </g>

      <path
        d="M80 84h8M84 80v8M532 516h8M536 512v8"
        stroke="var(--art-ink)"
        strokeOpacity=".25"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
