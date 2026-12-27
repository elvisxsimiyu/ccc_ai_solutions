"use client";

import { useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

const SECTION_IDS = ["home", ...navItems.map((item) => item.id)];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);

      const marker = window.scrollY + window.innerHeight * 0.36;
      let current = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (
          element &&
          element.getBoundingClientRect().top + window.scrollY <= marker
        ) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const requestUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    firstMobileLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const roots = [headerRef.current, mobileNavRef.current].filter(
        (root): root is HTMLElement => root !== null,
      );
      if (roots.length === 0) {
        return;
      }

      const focusable = roots
        .flatMap((root) =>
          Array.from(
            root.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            ),
          ),
        )
        .filter((element) => element.getClientRects().length > 0);

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 h-[4.5rem] border-b transition-colors duration-300 lg:h-[5.25rem]",
          scrolled || menuOpen
            ? "border-line bg-canvas/90 backdrop-blur-xl"
            : "border-transparent bg-canvas",
        )}
      >
      <Container className="flex h-full items-center justify-between gap-3 sm:gap-4">
        <a
          href="#home"
          aria-label="CCC AI Solutions — back to top"
          onClick={() => setMenuOpen(false)}
          className="relative z-50 rounded-md"
        >
          <Logo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {navItems.map((item) => {
            const active = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "relative inline-flex items-center py-2 text-[13px] font-semibold tracking-[-0.005em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-[3px] after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300",
                  active
                    ? "text-ink after:scale-x-100"
                    : "text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="hidden sm:block">
            <ButtonLink href="#contact" size="sm">
              Let&apos;s talk
            </ButtonLink>
          </div>

          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-line-strong/70 px-3 text-xs font-semibold text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface sm:gap-2 sm:px-4 lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="size-4" />
            ) : (
              <MenuIcon className="size-4" />
            )}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </Container>
      </header>

      {menuOpen ? (
        <div
          ref={mobileNavRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-enter fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-canvas lg:hidden"
        >
          <Container className="flex min-h-full flex-col pb-8 pt-3 sm:pt-5">
            <nav aria-label="Mobile primary">
              <ul className="border-t border-line">
                {navItems.map((item, index) => {
                  const active = activeSection === item.id;

                  return (
                    <li key={item.id} className="border-b border-line">
                      <a
                        ref={index === 0 ? firstMobileLinkRef : undefined}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "location" : undefined}
                        className="group flex items-center justify-between gap-4 py-4 sm:py-5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={cn(
                              "font-mono text-[10px] tracking-[0.16em]",
                              active ? "text-accent" : "text-muted",
                            )}
                          >
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              "font-display text-[2.25rem] leading-none tracking-[-0.02em] transition-colors duration-200",
                              active
                                ? "text-accent"
                                : "text-ink group-hover:text-accent",
                            )}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRightIcon className="size-5 text-muted transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto pt-8">
              <ButtonLink
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="w-full justify-between sm:w-auto sm:min-w-[15rem]"
              >
                Start a conversation
              </ButtonLink>
              <p className="mt-6 border-t border-line pt-5 font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] text-muted">
                A consultancy under Cabo Code &amp; Curate
              </p>
            </div>
          </Container>
        </div>
      ) : null}
    </>
  );
}
