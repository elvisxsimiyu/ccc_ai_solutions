"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { MoonIcon, SunIcon } from "./icons";

const STORAGE_KEY = "ccc-theme";

function currentTheme(): "dark" | "light" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => setIsDark(currentTheme() === "dark");
    sync();

    window.addEventListener("ccc:themechange", sync);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY)) {
          return;
        }
      } catch {
        return;
      }

      document.documentElement.dataset.theme = event.matches ? "dark" : "light";
      sync();
    };

    media.addEventListener("change", onSystemChange);

    return () => {
      window.removeEventListener("ccc:themechange", sync);
      media.removeEventListener("change", onSystemChange);
    };
  }, []);

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The switch still works for this visit when storage is unavailable.
    }

    setIsDark(next === "dark");
    window.dispatchEvent(new Event("ccc:themechange"));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className={cn(
        "group inline-flex size-11 shrink-0 items-center justify-center rounded-full",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative block h-6 w-11 rounded-full bg-surface-2 ring-1 ring-inset ring-line-strong/70 transition-[background-color,box-shadow] duration-300 group-hover:ring-accent/60"
      >
        <span className="theme-switch-knob absolute left-[3px] top-1/2 flex size-[18px] items-center justify-center rounded-full bg-btn text-btn-ink shadow-sm">
          {isDark ? (
            <MoonIcon className="size-3" />
          ) : (
            <SunIcon className="size-3" />
          )}
        </span>
      </span>
    </button>
  );
}
