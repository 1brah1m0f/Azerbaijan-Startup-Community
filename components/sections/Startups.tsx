"use client";

import Image from "next/image";
import { useLang } from "@/components/providers/LangProvider";
import { Tag } from "@/components/ui/ChipGroup";
import { Section, cardClasses } from "@/components/ui/Section";
import { SeeMoreGrid } from "@/components/ui/SeeMoreGrid";
import { startups } from "@/data/startups";
import type { Startup } from "@/data/types";
import { cn } from "@/lib/cn";
import { TODO } from "@/lib/options";

const domain = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function StartupCard({ startup }: { startup: Startup }) {
  // Fields still marked TODO are left out rather than shown as unknown.
  const tags = [
    startup.sector,
    startup.stage,
    ...(startup.lookingFor === TODO ? [] : startup.lookingFor),
  ].filter((tag) => tag !== TODO);

  return (
    <a
      href={startup.website}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(cardClasses, "group gap-4")}
    >
      <div className="flex h-[160px] items-center justify-center overflow-hidden rounded-xl bg-secondary/50 px-8">
        {startup.logo ? (
          <Image
            src={startup.logo}
            alt=""
            width={240}
            height={80}
            className="h-14 w-auto max-w-full object-contain opacity-60 grayscale transition-[transform,filter,opacity] duration-500 ease-soft group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <span className="text-3xl font-semibold tracking-tight text-foreground/60 transition-colors duration-500 group-hover:text-foreground">
            {startup.name}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.3px] text-foreground">
          {startup.name}
        </h3>
        <p className="text-[14px] leading-normal text-muted-foreground">
          {domain(startup.website)}
        </p>
      </div>

      {tags.length > 0 ? (
        <div className="mt-auto flex flex-wrap gap-2 pt-0.5">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      ) : null}
    </a>
  );
}

export function Startups() {
  const { d } = useLang();

  return (
    <Section id="startups" title={d.startups.title} sub={d.startups.sub}>
      <SeeMoreGrid
        items={startups}
        itemKey={(startup) => startup.name}
        render={(startup) => <StartupCard startup={startup} />}
        seeMoreLabel={d.startups.seeMore}
      />
    </Section>
  );
}
