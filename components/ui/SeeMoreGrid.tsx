"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Three-column grid that starts with one row and opens up on request. */
export function SeeMoreGrid<T>({
  items,
  itemKey,
  render,
  seeMoreLabel,
  initialCount = 3,
}: {
  items: readonly T[];
  itemKey: (item: T) => string;
  render: (item: T) => ReactNode;
  seeMoreLabel: string;
  initialCount?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initialCount);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
        {visible.map((item, index) => (
          <Reveal key={itemKey(item)} delay={(index % 3) * 70} className="h-full">
            {render(item)}
          </Reveal>
        ))}
      </div>

      {items.length > initialCount && !expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="group mt-[14px] inline-flex h-[34px] items-center justify-center gap-1 rounded-card px-5 py-2.5 text-[12.355px] font-medium leading-[18px] text-muted-foreground transition-opacity hover:opacity-80"
        >
          {seeMoreLabel}
          <Image
            src="/landing/see-more.svg"
            alt=""
            width={18}
            height={18}
            aria-hidden
            className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
        </button>
      ) : null}
    </div>
  );
}
