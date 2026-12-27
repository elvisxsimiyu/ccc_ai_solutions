import type { IndustryId } from "@/lib/content";

type IndustryVisualProps = {
  kind: IndustryId;
};

const ink = "var(--art-ink)";
const card = "var(--art-card)";
const accent = "var(--art-accent)";
const onAccent = "var(--art-on-accent)";

export function IndustryVisual({ kind }: IndustryVisualProps) {
  if (kind === "legal") {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <g transform="rotate(-5 108 92)">
          <rect
            x="48"
            y="30"
            width="102"
            height="126"
            rx="10"
            fill={card}
            stroke={ink}
            strokeOpacity=".16"
          />
          <path
            d="M64 50h42M64 66h28"
            stroke={ink}
            strokeOpacity=".2"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        <rect
          x="104"
          y="26"
          width="106"
          height="134"
          rx="10"
          fill={card}
          stroke={ink}
          strokeWidth="1.5"
        />
        <path
          d="M120 44h44"
          stroke={ink}
          strokeOpacity=".7"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M120 64h64M120 78h46"
          stroke={ink}
          strokeOpacity=".22"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <rect
          x="117"
          y="92"
          width="80"
          height="22"
          rx="5"
          fill={accent}
          fillOpacity=".13"
        />
        <rect x="122" y="98" width="2.5" height="10" rx="1.25" fill={accent} />
        <path
          d="M132 103h52"
          stroke={ink}
          strokeOpacity=".6"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M120 128h58M120 142h36"
          stroke={ink}
          strokeOpacity=".22"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <g className="transition-transform duration-500 group-hover:translate-x-1.5">
          <path
            d="M200 103h32"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="2 5"
            strokeLinecap="round"
          />
          <circle cx="272" cy="103" r="22" stroke={accent} strokeOpacity=".22" />
          <circle
            cx="272"
            cy="103"
            r="13"
            fill={card}
            stroke={accent}
            strokeWidth="2"
          />
          <path
            d="m266 103 4.2 4.2 7.2-8.2"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <circle cx="312" cy="54" r="4" fill={accent} fillOpacity=".5" />
        <path
          d="M302 54h-8M300 62l-6 5"
          stroke={accent}
          strokeOpacity=".45"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 4"
        />
      </svg>
    );
  }

  if (kind === "retail") {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <rect
          x="40"
          y="26"
          width="176"
          height="128"
          rx="14"
          fill={card}
          stroke={ink}
          strokeOpacity=".2"
          strokeWidth="1.5"
        />
        <path
          d="M56 43h42"
          stroke={ink}
          strokeOpacity=".68"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="196" cy="43" r="3.5" fill={accent} />

        <rect x="54" y="58" width="44" height="36" rx="6" fill={ink} />
        <circle cx="68" cy="76" r="5" stroke={onAccent} strokeWidth="1.6" />
        <path
          d="M79 76h9"
          stroke={onAccent}
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".8"
        />

        <rect
          x="108"
          y="58"
          width="44"
          height="36"
          rx="6"
          fill={card}
          stroke={ink}
          strokeOpacity=".18"
          strokeWidth="1.5"
        />
        <circle cx="122" cy="76" r="5" stroke={ink} strokeOpacity=".32" strokeWidth="1.5" />
        <path
          d="M133 76h9"
          stroke={ink}
          strokeOpacity=".24"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g className="transition-transform duration-500 group-hover:-translate-y-1.5">
          <rect x="162" y="58" width="44" height="36" rx="6" fill={accent} />
          <circle cx="176" cy="76" r="5" stroke={onAccent} strokeWidth="1.6" />
          <path
            d="M187 76h8"
            stroke={onAccent}
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".8"
          />
        </g>

        <rect
          x="54"
          y="104"
          width="44"
          height="36"
          rx="6"
          fill={ink}
          fillOpacity=".11"
        />
        <circle cx="68" cy="122" r="5" stroke={ink} strokeOpacity=".32" strokeWidth="1.5" />
        <path
          d="M79 122h8"
          stroke={ink}
          strokeOpacity=".24"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <rect
          x="108"
          y="104"
          width="44"
          height="36"
          rx="6"
          fill={accent}
          fillOpacity=".16"
        />
        <circle cx="122" cy="122" r="5" stroke={accent} strokeWidth="1.6" />
        <path
          d="M133 122h9"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".8"
        />

        <rect
          x="162"
          y="104"
          width="44"
          height="36"
          rx="6"
          fill={card}
          stroke={ink}
          strokeOpacity=".18"
          strokeWidth="1.5"
        />
        <circle cx="176" cy="122" r="5" stroke={ink} strokeOpacity=".32" strokeWidth="1.5" />
        <path
          d="M187 122h8"
          stroke={ink}
          strokeOpacity=".24"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g className="transition-transform duration-500 group-hover:translate-x-1.5">
          <path
            d="M222 90h26"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="2 5"
            strokeLinecap="round"
          />
          <path
            d="m242 84 7 6-7 6"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <rect
          x="256"
          y="50"
          width="70"
          height="80"
          rx="14"
          fill={card}
          stroke={ink}
          strokeOpacity=".3"
          strokeWidth="1.5"
        />
        <circle cx="291" cy="76" r="12" fill={accent} />
        <path
          d="m286.5 76 3.2 3.2 5.5-6.2"
          stroke={onAccent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M273 99h36M273 110h24"
          stroke={ink}
          strokeOpacity=".23"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "events-hospitality") {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <rect
          x="54"
          y="20"
          width="252"
          height="140"
          rx="12"
          fill={card}
          stroke={ink}
          strokeWidth="1.5"
        />
        <path
          d="M54 54h252M160 54v106"
          stroke={ink}
          strokeOpacity=".22"
        />
        <rect
          x="72"
          y="33"
          width="66"
          height="6"
          rx="3"
          fill={ink}
          opacity=".8"
        />
        <rect
          x="180"
          y="33"
          width="88"
          height="6"
          rx="3"
          fill={ink}
          opacity=".22"
        />
        <rect x="72" y="70" width="70" height="32" rx="5" fill={ink} />
        <path
          d="M86 86h20"
          stroke={onAccent}
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".7"
        />
        <rect
          x="72"
          y="114"
          width="70"
          height="28"
          rx="5"
          fill={ink}
          opacity=".14"
        />
        <rect
          x="180"
          y="70"
          width="108"
          height="72"
          rx="6"
          fill={ink}
          fillOpacity=".035"
          stroke={ink}
          strokeOpacity=".22"
          strokeWidth="1.5"
        />
        <rect x="192" y="82" width="38" height="22" rx="5" fill={accent} />
        <rect
          x="238"
          y="82"
          width="38"
          height="22"
          rx="5"
          fill={ink}
          fillOpacity=".16"
        />
        <rect
          x="192"
          y="114"
          width="84"
          height="14"
          rx="4"
          fill={ink}
          fillOpacity=".13"
        />

        <circle
          cx="141"
          cy="128"
          r="4"
          fill={card}
          stroke={accent}
          strokeWidth="2"
        />
        <path
          d="M141 128c20 0 25-14 37-22 8-5 9-12 14-21"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 5"
        />
        <circle
          className="transition-transform duration-500 group-hover:-translate-y-1"
          cx="192"
          cy="85"
          r="4"
          fill={onAccent}
        />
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
      <rect
        x="44"
        y="24"
        width="272"
        height="132"
        rx="14"
        fill={card}
        stroke={ink}
        strokeOpacity=".2"
        strokeWidth="1.5"
      />
      <path
        d="M62 43h44"
        stroke={ink}
        strokeOpacity=".68"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="294" cy="43" r="3.5" fill={accent} />

      <circle cx="72" cy="72" r="7" fill={accent} />
      <path
        d="m68.5 72 2.3 2.3 4-4.5"
        stroke={onAccent}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M88 72h102"
        stroke={ink}
        strokeOpacity=".58"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <circle
        cx="72"
        cy="100"
        r="6.5"
        stroke={ink}
        strokeOpacity=".25"
        strokeWidth="1.5"
      />
      <path
        d="M88 100h126"
        stroke={ink}
        strokeOpacity=".22"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <circle
        cx="72"
        cy="128"
        r="6.5"
        stroke={ink}
        strokeOpacity=".25"
        strokeWidth="1.5"
      />
      <path
        d="M88 128h74"
        stroke={ink}
        strokeOpacity=".22"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M232 64v70"
        stroke={ink}
        strokeOpacity=".1"
        strokeWidth="1.5"
      />

      <rect
        x="250"
        y="114"
        width="9"
        height="22"
        rx="4.5"
        fill={ink}
        fillOpacity=".16"
      />
      <rect
        className="transition-transform duration-500 group-hover:-translate-y-1.5"
        x="268"
        y="98"
        width="9"
        height="38"
        rx="4.5"
        fill={accent}
      />
      <rect
        x="286"
        y="80"
        width="9"
        height="56"
        rx="4.5"
        fill={ink}
        fillOpacity=".3"
      />

      <path
        d="M250 144h45"
        stroke={ink}
        strokeOpacity=".14"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
