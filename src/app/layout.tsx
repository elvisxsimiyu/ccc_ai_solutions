import type { Metadata } from "next";
import type { Viewport } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Manrope,
} from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CCC AI Solutions | Intelligence meets implementation.",
  description:
    "CCC AI Solutions helps businesses identify practical AI opportunities and implement focused, useful solutions. A technology consultancy under Cabo Code & Curate.",
  applicationName: "CCC AI Solutions",
  keywords: [
    "CCC AI Solutions",
    "AI consultancy",
    "AI readiness assessment",
    "workflow assessment",
    "process automation",
    "custom AI applications",
    "AI integrations",
    "Cabo Code & Curate",
    "industry-agnostic AI consultancy",
    "legal and professional services",
    "retail and commerce",
    "events",
    "hospitality",
    "business operations",
  ],
  openGraph: {
    title: "CCC AI Solutions | Intelligence meets implementation.",
    description:
      "Practical AI for real operations. CCC AI Solutions helps businesses identify useful AI opportunities and implement right-sized solutions.",
    type: "website",
    siteName: "CCC AI Solutions",
  },
  twitter: {
    card: "summary",
    title: "CCC AI Solutions | Intelligence meets implementation.",
    description:
      "Practical AI for real operations. CCC AI Solutions helps businesses identify useful AI opportunities and implement right-sized solutions.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#071824" },
  ],
  colorScheme: "light dark",
};

const themeInitScript = `(function(){try{var k="ccc-theme",s=window.localStorage.getItem(k),t=s==="dark"||s==="light"?s:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${instrumentSerif.variable} ${plexMono.variable} min-h-full bg-canvas font-sans text-ink antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
