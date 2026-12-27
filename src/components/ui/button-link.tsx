import type { MouseEventHandler, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from "./icons";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  size?: "sm" | "md";
  icon?: "right" | "down";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function ButtonLink({
  href,
  children,
  size = "md",
  icon = "right",
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center rounded-full bg-btn font-semibold tracking-[0.005em] text-btn-ink transition-colors duration-300 hover:bg-btn-hover hover:text-btn-hover-ink",
        size === "md"
          ? "min-h-[3.25rem] gap-4 py-2 pl-6 pr-2.5 text-[13px]"
          : "min-h-11 gap-3 py-1.5 pl-5 pr-2 text-xs",
        className,
      )}
    >
      <span>{children}</span>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-btn-icon text-btn-icon-ink transition-transform duration-300 group-hover:translate-x-0.5",
          size === "md" ? "size-8" : "size-7",
        )}
      >
        {icon === "down" ? (
          <ArrowDownIcon className="size-4" />
        ) : (
          <ArrowRightIcon className="size-4" />
        )}
      </span>
    </a>
  );
}

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function TextLink({ href, children, className }: TextLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 py-3 text-[13px] font-semibold tracking-[-0.005em] text-ink",
        className,
      )}
    >
      <span className="border-b border-ink/25 pb-0.5 transition-colors duration-300 group-hover:border-accent">
        {children}
      </span>
      <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
