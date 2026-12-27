import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { contactChannels } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-canvas pb-20 pt-4 sm:pb-24 sm:pt-6 lg:pb-28 lg:pt-8"
    >
      <Container>
        <div
          data-tone="dark"
          className="relative isolate overflow-hidden rounded-[1.75rem] bg-panel px-6 py-10 text-paper sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16 xl:px-16 xl:py-20"
        >
          <div
            aria-hidden="true"
            className="blueprint-grid-dark pointer-events-none absolute inset-0 -z-10 opacity-70"
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
            <div className="reveal reveal-left lg:col-span-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.19em] text-paper/60">
                <span className="text-teal-soft">05</span>
                <span aria-hidden="true" className="mx-2.5 opacity-40">
                  /
                </span>
                <span>Contact</span>
              </p>

              <h2
                id="contact-title"
                className="mt-5 text-balance font-display text-[clamp(2.8rem,10.5vw,4rem)] leading-[0.93] tracking-[-0.025em] text-paper sm:text-[clamp(3.2rem,5vw,4.75rem)]"
              >
                Let&apos;s begin with{" "}
                <span className="block italic text-teal-soft">
                  the work itself.
                </span>
              </h2>

              <p className="mt-6 max-w-[32rem] text-[0.98rem] leading-7 text-paper/70">
                Tell us what you&apos;re trying to improve, where the friction
                shows up and what you&apos;ve already tried. We&apos;ll have a
                straightforward conversation about whether AI is the right
                answer — and what a sensible next step could look like.
              </p>

              <p className="mt-6 flex items-start gap-3 text-xs leading-5 text-paper/60">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-soft" />
                <span>No pitch deck needed. Bring the workflow as it is.</span>
              </p>

              <div className="mt-8 rounded-[1.15rem] border border-paper/12 bg-white/[0.04] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.17em] text-paper/65">
                    Contact details
                  </h3>
                  <span className="inline-flex items-center gap-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-teal-soft">
                    <span className="size-1.5 rounded-full bg-teal-soft" />
                    Coming soon
                  </span>
                </div>

                <dl className="mt-3 divide-y divide-paper/10 border-y border-paper/10">
                  {contactChannels.map((channel) => (
                    <div
                      key={channel.label}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-paper/55">
                        {channel.label}
                      </dt>
                      <dd className="text-[13px] font-medium text-paper/80">
                        {channel.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 text-[11.5px] leading-5 text-paper/65">
                  Direct contact channels are still being confirmed. Use the
                  enquiry form to get in touch now.
                </p>
              </div>
            </div>

            <div className="reveal reveal-right lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
