import { TextLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ServiceGlyph } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      data-tone="dark"
      className="bg-panel py-24 text-paper sm:py-28 lg:py-36"
    >
      <Container>
        <SectionHeading
          id="services-title"
          index="01"
          label="Services"
          title={
            <>
              Where AI becomes <em className="text-accent">useful.</em>
            </>
          }
          description="We start with the work, not the technology. Whether you need a clear place to begin or a partner to build and embed a solution, we meet you at the right point."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={cn(
                "reveal reveal-up group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-paper/10 bg-white/[0.035] p-6 transition-[background-color,border-color] duration-300 hover:border-accent/40 hover:bg-white/[0.055] sm:p-7 lg:min-h-[20rem]",
                index % 3 === 1 && "reveal-step-2",
                index % 3 === 2 && "reveal-step-3",
              )}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <ServiceGlyph
                  name={service.icon}
                  className="size-10 text-accent transition-transform duration-500 group-hover:-translate-y-0.5"
                />
                <span className="font-mono text-[10.5px] tracking-[0.16em] text-paper/55">
                  0{index + 1}
                </span>
              </div>
              <div className="mt-auto pt-12 lg:pt-14">
                <h3 className="max-w-[20ch] text-[1.22rem] font-bold leading-[1.25] tracking-[-0.03em] text-paper sm:text-[1.32rem]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[0.925rem] leading-[1.75] text-paper/70">
                  {service.description}
                </p>
              </div>
            </article>
          ))}

          <article
            data-tone="light"
            className="reveal reveal-up reveal-step-3 flex flex-col justify-between rounded-[1.25rem] bg-paper p-6 text-ink sm:p-7 lg:min-h-[20rem]"
          >
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-accent">
              Not sure where to start?
            </p>
            <div className="mt-10">
              <h3 className="max-w-[15ch] text-balance font-display text-[2.25rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.5rem]">
                Begin with a{" "}
                <em className="text-accent">readiness assessment.</em>
              </h3>
              <p className="mt-4 max-w-[29ch] text-sm leading-6 text-muted">
                A focused first step to find the opportunities worth pursuing
                — and the ones to leave alone.
              </p>
              <TextLink href="#contact" className="mt-6">
                Start a conversation
              </TextLink>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
