import { ButtonLink, TextLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/content";

import { HeroOrbit } from "./hero-orbit";
import { WorkingBrief } from "./working-brief";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-canvas"
    >
      <Container className="relative z-10">
        <div className="grid gap-12 pb-14 pt-12 sm:pt-16 lg:pb-16 lg:pt-20 xl:grid-cols-12 xl:items-end xl:gap-8">
          <div className="relative z-10 xl:col-span-8">
            <p
              className="hero-enter flex items-center gap-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted"
              style={{ animationDelay: "40ms" }}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-accent" />
              <span className="sm:hidden">Under Cabo Code &amp; Curate</span>
              <span className="hidden sm:inline">AI consultancy</span>
              <span
                aria-hidden="true"
                className="hidden h-px w-5 bg-line-strong sm:block"
              />
              <span className="hidden sm:inline">Cabo Code &amp; Curate</span>
            </p>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(2.65rem,13.35vw,6.4rem)] font-normal leading-[0.87] tracking-[-0.03em] text-ink xl:text-[clamp(4.25rem,8.2vw,7.6rem)]"
            >
              <span className="hero-line">
                <span
                  className="hero-line-inner"
                  style={{ animationDelay: "120ms" }}
                >
                  Intelligence
                </span>
              </span>{" "}
              <span className="hero-line pl-[0.18em]">
                <span
                  className="hero-line-inner"
                  style={{ animationDelay: "220ms" }}
                >
                  meets
                </span>
              </span>{" "}
              <span className="hero-line italic text-accent">
                <span
                  className="hero-line-inner"
                  style={{ animationDelay: "320ms" }}
                >
                  implementation.
                </span>
              </span>
            </h1>

            <div
              className="hero-enter mt-8 grid gap-7 sm:mt-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10"
              style={{ animationDelay: "420ms" }}
            >
              <p className="max-w-[37rem] text-[1.02rem] leading-8 text-muted sm:text-[1.08rem]">
                CCC AI Solutions helps businesses identify where AI can create
                real value — then designs, builds and embeds practical
                solutions around the way their teams already work.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:justify-end">
                <ButtonLink href="#services" icon="down">
                  Explore services
                </ButtonLink>
                <TextLink href="#contact">Start a conversation</TextLink>
              </div>
            </div>
          </div>

          <div
            className="hero-enter relative z-0 xl:col-span-4"
            style={{ animationDelay: "520ms" }}
          >
            <HeroOrbit className="pointer-events-none absolute -left-48 -top-28 hidden h-[620px] w-[640px] xl:block" />
            <WorkingBrief />
          </div>
        </div>

        <div
          className="hero-enter flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line py-6 font-mono text-[10px] font-medium uppercase leading-5 tracking-[0.14em] text-muted sm:gap-x-5"
          style={{ animationDelay: "620ms" }}
        >
          <span className="text-accent">Capabilities</span>
          <span
            aria-hidden="true"
            className="hidden h-px w-6 bg-line-strong sm:block"
          />
          {services.map((service, index) => (
            <span
              key={service.title}
              className="inline-flex items-center gap-4 sm:gap-5"
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-line-strong"
                />
              ) : null}
              <span>{service.title}</span>
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
