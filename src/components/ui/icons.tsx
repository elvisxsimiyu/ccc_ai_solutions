import type { ReactNode, SVGProps } from "react";

import type { ServiceIconName } from "@/lib/content";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </IconBase>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </IconBase>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 20V4M6 10l6-6 6 6" />
    </IconBase>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </IconBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 8h16M4 16h16" />
    </IconBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </IconBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </IconBase>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8" y="8" width="11" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" />
    </IconBase>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.5v.5" />
    </IconBase>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3" />
    </IconBase>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20.4 14.2A8.2 8.2 0 0 1 9.8 3.6 8.5 8.5 0 1 0 20.4 14.2Z" />
    </IconBase>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3.2 4.2 3.2 13.8 0 18M12 3c-3.2 4.2-3.2 13.8 0 18" />
    </IconBase>
  );
}

type ServiceGlyphProps = IconProps & {
  name: ServiceIconName;
};

export function ServiceGlyph({ name, ...props }: ServiceGlyphProps) {
  let art: ReactNode;

  switch (name) {
    case "readiness":
      art = (
        <>
          <circle cx="19" cy="21" r="11" />
          <circle cx="19" cy="21" r="5.5" />
          <path d="M19 10V5M19 37v-5M8 21H3M35 21h-5" />
          <path d="M19 21 29.5 10.5" strokeDasharray="2 3" />
          <circle
            cx="30.5"
            cy="9.5"
            r="2.6"
            fill="currentColor"
            stroke="none"
          />
        </>
      );
      break;
    case "automation":
      art = (
        <>
          <rect x="4" y="5" width="11" height="8" rx="2.5" />
          <rect x="25" y="5" width="11" height="8" rx="2.5" />
          <rect x="14.5" y="27" width="11" height="8" rx="2.5" />
          <path d="M15 9h10M20 13v8M9.5 13v8c0 3.3 2.7 6 6 6M30.5 13v8c0 3.3-2.7 6-6 6" />
        </>
      );
      break;
    case "agents":
      art = (
        <>
          <rect x="5" y="7" width="30" height="26" rx="4" />
          <path d="M5 14h30" />
          <circle
            cx="9.5"
            cy="10.5"
            r=".8"
            fill="currentColor"
            stroke="none"
          />
          <circle
            cx="12.5"
            cy="10.5"
            r=".8"
            fill="currentColor"
            stroke="none"
          />
          <path d="M11 20h8M11 25h5M22 19l3.5 3.5L22 26M27 26h4" />
        </>
      );
      break;
    case "integrations":
      art = (
        <>
          <rect x="3.5" y="12.5" width="13" height="15" rx="4" />
          <rect x="23.5" y="12.5" width="13" height="15" rx="4" />
          <path d="M16.5 20h7" />
          <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none" />
          <circle
            cx="8"
            cy="20"
            r="1.2"
            fill="currentColor"
            stroke="none"
          />
          <circle
            cx="32"
            cy="20"
            r="1.2"
            fill="currentColor"
            stroke="none"
          />
        </>
      );
      break;
    case "support":
      art = (
        <>
          <path d="M20 4.5c4.5 1.4 8.5 2.3 11.5 2.9v10.3c0 7.3-4.7 12.9-11.5 16.1C13.2 30.6 8.5 25 8.5 17.7V7.4C11.5 6.8 15.5 5.9 20 4.5Z" />
          <path d="m14.5 19.5 3.6 3.6 7.5-7.9" />
        </>
      );
      break;
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {art}
    </svg>
  );
}
