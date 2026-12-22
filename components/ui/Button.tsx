import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-elevated hover:-translate-y-px hover:shadow-elevated-hover",
  secondary:
    "bg-secondary text-secondary-foreground hover:-translate-y-px hover:shadow-elevated-hover",
  outline: "border border-foreground/15 bg-transparent hover:bg-muted",
  ghost: "bg-transparent hover:bg-muted",
};

const base = cn(
  "inline-flex h-11 items-center justify-center gap-2 rounded-card px-[26px] py-2 text-[15px] font-medium leading-[22px]",
  "transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out",
  "active:translate-y-0 active:scale-[0.97]",
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "disabled:pointer-events-none disabled:opacity-50",
);

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
