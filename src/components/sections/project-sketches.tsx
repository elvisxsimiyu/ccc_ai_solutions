import type { DemonstrationSketch } from "@/lib/content";

type ProjectSketchProps = {
  kind: DemonstrationSketch;
};

export function ProjectSketch({ kind }: ProjectSketchProps) {
  if (kind === "enquiry") {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <rect
          x="38"
          y="30"
          width="112"
          height="120"
          rx="10"
          fill="var(--art-card)"
          stroke="var(--art-ink)"
          strokeOpacity=".18"
        />
        <rect
          x="54"
          y="46"
          width="44"
          height="6"
          rx="3"
          fill="var(--art-ink)"
          opacity=".7"
        />
        <path
          d="M54 68h76M54 83h62M54 98h70M54 113h46"
          stroke="var(--art-ink)"
          strokeOpacity=".22"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M54 132h42"
          stroke="var(--art-accent)"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".85"
        />

        <g className="transition-transform duration-500 group-hover:translate-x-1.5">
          <path
            d="M166 90h31"
            stroke="var(--art-accent)"
            strokeWidth="2"
            strokeDasharray="2 5"
            strokeLinecap="round"
          />
          <path
            d="m195 84 7 6-7 6"
            stroke="var(--art-accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <rect
          x="210"
          y="26"
          width="112"
          height="128"
          rx="10"
          fill="var(--art-card)"
          stroke="var(--art-ink)"
          strokeOpacity=".3"
          strokeWidth="1.5"
        />
        <path
          d="M224 46h42"
          stroke="var(--art-ink)"
          strokeOpacity=".7"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="306" cy="46" r="4" fill="var(--art-accent)" />
        <path
          d="M222 70h88M222 118h88"
          stroke="var(--art-ink)"
          strokeOpacity=".08"
        />

        <circle cx="230" cy="84" r="7" fill="var(--art-accent)" />
        <path
          d="m227 84 2.2 2.2 4-4.2"
          stroke="var(--art-on-accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M246 84h48"
          stroke="var(--art-ink)"
          strokeOpacity=".62"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle
          cx="230"
          cy="102"
          r="6.3"
          stroke="var(--art-ink)"
          strokeOpacity=".25"
          strokeWidth="1.5"
        />
        <path
          d="M246 102h58"
          stroke="var(--art-ink)"
          strokeOpacity=".2"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle
          cx="230"
          cy="120"
          r="6.3"
          stroke="var(--art-ink)"
          strokeOpacity=".25"
          strokeWidth="1.5"
        />
        <path
          d="M246 120h36"
          stroke="var(--art-ink)"
          strokeOpacity=".2"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "routing") {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M42 52h104a14 14 0 0 1 14 14v32a14 14 0 0 1-14 14H86l-18 16V112H42a14 14 0 0 1-14-14V66a14 14 0 0 1 14-14Z"
          fill="var(--art-card)"
          stroke="var(--art-ink)"
          strokeOpacity=".25"
          strokeWidth="1.5"
        />
        <path
          d="M46 74h66M46 88h82M46 102h52"
          stroke="var(--art-ink)"
          strokeOpacity=".24"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M46 74h66"
          stroke="var(--art-ink)"
          strokeOpacity=".48"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M164 88c24 0 26-40 54-40M164 88c24 0 26 40 54 40"
          stroke="var(--art-ink)"
          strokeOpacity=".25"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 5"
        />
        <path
          d="M164 88h54"
          stroke="var(--art-accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <g className="transition-transform duration-500 group-hover:translate-x-1">
          <rect
            x="224"
            y="32"
            width="104"
            height="32"
            rx="8"
            fill="var(--art-card)"
            stroke="var(--art-ink)"
            strokeOpacity=".2"
            strokeWidth="1.5"
          />
          <circle cx="240" cy="48" r="4.5" fill="var(--art-ink)" opacity=".32" />
          <path
            d="M252 48h44"
            stroke="var(--art-ink)"
            strokeOpacity=".22"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <rect x="224" y="72" width="104" height="32" rx="8" fill="var(--art-accent)" />
          <circle cx="240" cy="88" r="4.5" fill="var(--art-on-accent)" opacity=".85" />
          <path
            d="M252 88h44"
            stroke="var(--art-on-accent)"
            strokeOpacity=".85"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <rect
            x="224"
            y="112"
            width="104"
            height="32"
            rx="8"
            fill="var(--art-card)"
            stroke="var(--art-ink)"
            strokeOpacity=".2"
            strokeWidth="1.5"
          />
          <circle cx="240" cy="128" r="4.5" fill="var(--art-ink)" opacity=".32" />
          <path
            d="M252 128h38"
            stroke="var(--art-ink)"
            strokeOpacity=".22"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <g transform="rotate(-6 102 90)">
        <rect
          x="44"
          y="38"
          width="98"
          height="108"
          rx="10"
          fill="var(--art-card)"
          stroke="var(--art-ink)"
          strokeOpacity=".14"
        />
      </g>
      <g transform="rotate(2 108 90)">
        <rect
          x="56"
          y="32"
          width="98"
          height="112"
          rx="10"
          fill="var(--art-card)"
          stroke="var(--art-ink)"
          strokeOpacity=".2"
        />
      </g>
      <g className="transition-transform duration-500 group-hover:-translate-y-1">
        <rect
          x="68"
          y="26"
          width="98"
          height="116"
          rx="10"
          fill="var(--art-card)"
          stroke="var(--art-ink)"
          strokeWidth="1.5"
        />
        <path
          d="M84 46h48"
          stroke="var(--art-ink)"
          strokeOpacity=".7"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M84 66h64M84 81h52M84 96h62M84 111h40"
          stroke="var(--art-ink)"
          strokeOpacity=".22"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M84 130h36"
          stroke="var(--art-accent)"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".85"
        />
      </g>

      <g className="transition-transform duration-500 group-hover:translate-x-1.5">
        <path
          d="M176 88h25"
          stroke="var(--art-accent)"
          strokeWidth="2"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <path
          d="m196 82 7 6-7 6"
          stroke="var(--art-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <rect
        x="208"
        y="26"
        width="112"
        height="128"
        rx="10"
        fill="var(--art-card)"
        stroke="var(--art-ink)"
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <path
        d="M222 44h34"
        stroke="var(--art-ink)"
        strokeOpacity=".7"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="304" cy="44" r="4" fill="var(--art-accent)" />

      <rect x="222" y="62" width="10" height="10" rx="2.5" fill="var(--art-accent)" />
      <path
        d="m224.6 67 2 2 3.4-4"
        stroke="var(--art-on-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M240 67h46M240 75h26"
        stroke="var(--art-accent)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".78"
      />

      <path
        d="M220 86h88M220 118h88"
        stroke="var(--art-ink)"
        strokeOpacity=".08"
      />

      <rect
        x="222"
        y="94"
        width="10"
        height="10"
        rx="2.5"
        stroke="var(--art-ink)"
        strokeOpacity=".25"
        strokeWidth="1.5"
      />
      <path
        d="M240 99h52M240 107h22"
        stroke="var(--art-ink)"
        strokeOpacity=".22"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <rect
        x="222"
        y="126"
        width="10"
        height="10"
        rx="2.5"
        stroke="var(--art-ink)"
        strokeOpacity=".25"
        strokeWidth="1.5"
      />
      <path
        d="M240 131h38M240 139h30"
        stroke="var(--art-ink)"
        strokeOpacity=".22"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
