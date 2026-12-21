import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "default" | "compact";

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-medium tracking-[0.02em] transition-colors rounded-none border min-h-[44px] text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--surface-fg)] text-[var(--surface-bg)] border-[var(--surface-fg)] hover:opacity-90",
  secondary:
    "bg-transparent text-[var(--surface-fg)] border-[var(--surface-border)] hover:border-[var(--surface-fg)] hover:bg-[var(--surface-elevated)]",
  ghost:
    "bg-transparent text-[var(--surface-fg)] border-transparent underline underline-offset-4 decoration-[var(--surface-border)] hover:decoration-[var(--surface-fg)] px-1",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "px-6 py-3",
  compact: "px-4 py-2.5",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "default",
  className,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface ActionLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function ActionLink({
  href,
  variant = "primary",
  size = "default",
  className,
  children,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
    >
      {children}
    </Link>
  );
}
