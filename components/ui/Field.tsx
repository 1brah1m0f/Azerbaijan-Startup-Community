"use client";

import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

const controlClasses =
  "w-full rounded-md border border-foreground/15 bg-background px-3 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

function Label({
  htmlFor,
  children,
  hint,
}: {
  htmlFor: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-sm font-semibold text-foreground flex items-baseline gap-2"
    >
      <span>{children}</span>
      {hint ? (
        <span className="text-xs font-normal text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  );
}

function Error({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-destructive font-medium">
      {message}
    </p>
  );
}

type BaseProps = {
  label: string;
  error?: string;
  hint?: string;
};

export function Input({
  label,
  error,
  hint,
  className,
  ...rest
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} hint={hint}>
        {label}
      </Label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          controlClasses,
          error && "border-destructive",
          className,
        )}
        {...rest}
      />
      <Error id={errorId} message={error} />
    </div>
  );
}

export function Select({
  label,
  error,
  hint,
  className,
  children,
  ...rest
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} hint={hint}>
        {label}
      </Label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          controlClasses,
          "select-chevron pr-11",
          error && "border-destructive",
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <Error id={errorId} message={error} />
    </div>
  );
}

export function Textarea({
  label,
  error,
  hint,
  className,
  maxLength,
  value,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  const errorId = `${id}-error`;
  const used = typeof value === "string" ? value.length : 0;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} hint={hint}>
        {label}
      </Label>
      <textarea
        id={id}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          controlClasses,
          "resize-none",
          error && "border-destructive",
          className,
        )}
        {...rest}
      />
      <div className="flex items-start justify-between gap-4">
        <Error id={errorId} message={error} />
        {maxLength ? (
          <span className="ml-auto text-xs text-muted-foreground tabular-nums shrink-0">
            {maxLength - used}
          </span>
        ) : null}
      </div>
    </div>
  );
}
