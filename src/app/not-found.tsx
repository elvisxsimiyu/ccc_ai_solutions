import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = {
  title: "Page not found | CCC AI Solutions",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-canvas">
      <div
        aria-hidden="true"
        className="blueprint-grid-light pointer-events-none absolute inset-0 -z-10 opacity-50"
      />
      <Container className="flex flex-1 flex-col justify-center py-20">
        <Link
          href="/"
          aria-label="CCC AI Solutions — home"
          className="inline-flex w-fit rounded-md"
        >
          <Logo />
        </Link>

        <p className="mt-16 font-mono text-[11px] font-medium uppercase tracking-[0.19em] text-muted">
          <span className="text-accent">404</span>
          <span aria-hidden="true" className="mx-2.5 opacity-40">
            /
          </span>
          <span>Off the map</span>
        </p>
        <h1 className="mt-5 max-w-[13ch] text-balance font-display text-[clamp(3.15rem,7vw,6rem)] leading-[0.93] tracking-[-0.025em] text-ink">
          That page isn&apos;t{" "}
          <em className="text-accent">part of the brief.</em>
        </h1>
        <p className="mt-6 max-w-[34rem] text-base leading-7 text-muted">
          The address may have changed, or it may never have existed.
          Let&apos;s get you back to something useful.
        </p>
        <div className="mt-8">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
