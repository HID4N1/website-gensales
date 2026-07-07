import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-accent)] text-white shadow-lg shadow-fuchsia-950/15 hover:bg-[#a2369d]",
  secondary:
    "bg-[var(--color-blue)] text-[var(--color-navy)] shadow-lg shadow-cyan-950/10 hover:bg-[#68c6e4]",
  outline:
    "border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/15",
  ghost:
    "text-[var(--color-navy)] hover:bg-slate-100 hover:text-[var(--color-blue)]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

type BaseButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonProps = BaseButtonProps & {
  href?: string;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  download?: boolean | string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  "aria-label"?: string;
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  type = "button",
  target,
  rel,
  download,
  disabled,
  onClick,
  "aria-label": ariaLabel,
}: ButtonProps) {

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    if (href.startsWith("#") || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          target={target}
          rel={rel}
          download={download}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={rel}
        download={download}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
