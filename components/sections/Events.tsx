"use client";

import Image from "next/image";
import { useLang } from "@/components/providers/LangProvider";
import { Section } from "@/components/ui/Section";
import { SeeMoreGrid } from "@/components/ui/SeeMoreGrid";

type EventItem = { readonly title: string; readonly description: string };

function EventCard({ title, description }: EventItem) {
  return (
    <article className="group flex flex-col gap-5">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl">
        <Image
          src="/landing/event-demo-day.png"
          alt=""
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(min-width: 768px) 320px, 100vw"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/25 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-col gap-[3px]">
        <h3 className="text-[18.8px] font-medium leading-[30px] tracking-[-0.376px] text-foreground transition-opacity duration-300 ease-out group-hover:opacity-80 motion-reduce:transition-none">
          {title}
        </h3>
        <p className="text-[15px] leading-[22px] text-muted-foreground">
          {description}
        </p>
      </div>
    </article>
  );
}

export function Events() {
  const { d } = useLang();

  return (
    <Section id="events" title={d.events.title} sub={d.events.sub}>
      <SeeMoreGrid
        items={d.events.items}
        itemKey={(event) => event.title}
        render={(event) => <EventCard {...event} />}
        seeMoreLabel={d.events.seeMore}
      />
    </Section>
  );
}
