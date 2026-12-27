import { Container } from "@/components/ui/container";
import { ArrowUpIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { navItems } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-canvas pb-8 pt-4 sm:pb-10">
      <Container>
        <div className="border-t border-line pt-10 sm:pt-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
            <div className="col-span-2 md:col-span-5">
              <a
                href="#home"
                aria-label="CCC AI Solutions — back to top"
                className="inline-flex rounded-md"
              >
                <Logo />
              </a>
              <p className="mt-5 max-w-[22rem] text-sm leading-6 text-muted">
                Intelligence meets implementation. Practical AI for real
                operations, under Cabo Code &amp; Curate.
              </p>
            </div>

            <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
              <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                Explore
              </h2>
              <ul className="mt-3 space-y-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-8 items-center text-sm font-medium text-ink/80 transition-colors duration-200 hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-3">
              <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                Illustrative areas
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>Legal &amp; professional</li>
                <li>Retail &amp; commerce</li>
                <li>Events &amp; hospitality</li>
                <li>General operations</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 CCC AI Solutions. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>Under Cabo Code &amp; Curate</span>
              <a
                href="#home"
                className="inline-flex min-h-7 items-center gap-1.5 text-ink transition-colors duration-200 hover:text-accent"
              >
                Back to top
                <ArrowUpIcon className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
