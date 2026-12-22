"use client";

import { cn } from "@/lib/cn";

/**
 * Multi-select chips. Selected chips are filled with the primary color.
 *
 * Rendered as a group of toggle buttons so screen readers announce the
 * pressed state; the selected values go into the payload as a real array.
 */
export function ChipGroup<T extends string>({
  label,
  hint,
  options,
  labels,
  value,
  onChange,
  error,
}: {
  label: string;
  hint?: string;
  options: readonly T[];
  /** Display label per option value. */
  labels: Record<string, string>;
  value: readonly T[];
  onChange: (next: T[]) => void;
  error?: string;
}) {
  const toggle = (option: T) => {
    onChange(
      value.includes(option)
        ? value.filter((item) => item !== option)
        : [...value, option],
    );
  };

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-foreground flex items-baseline gap-2">
        <span>{label}</span>
        {hint ? (
          <span className="text-xs font-normal text-muted-foreground">{hint}</span>
        ) : null}
      </legend>
      <div className="flex flex-wrap gap-2 pt-1">
        {options.map((option) => {
          const selected = value.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(option)}
              className={cn(
                "px-4 py-2 rounded-pill text-sm font-medium border transition-all duration-200",
                selected
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-foreground/15 text-foreground/75 hover:border-foreground/40",
              )}
            >
              {labels[option] ?? option}
            </button>
          );
        })}
      </div>
      {error ? (
        <p className="text-sm text-destructive font-medium">{error}</p>
      ) : null}
    </fieldset>
  );
}

/** Small read-only tag used on the startup and mentor cards. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-3 py-1.5 text-xs font-medium tracking-[-0.02em] text-foreground/75 ring-1 ring-inset ring-foreground/10",
      )}
    >
      {children}
    </span>
  );
}
