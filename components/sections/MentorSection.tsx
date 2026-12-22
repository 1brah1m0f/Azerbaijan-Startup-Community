"use client";

import Image from "next/image";
import { useLang } from "@/components/providers/LangProvider";
import { ButtonLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/ChipGroup";
import { Check } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section, cardClasses } from "@/components/ui/Section";
import { mentors } from "@/data/mentors";
import type { Mentor } from "@/data/types";
import { cn } from "@/lib/cn";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

function MentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <article className={cn(cardClasses, "gap-4")}>
      <div className="flex items-center gap-3">
        <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary text-sm font-semibold">
          {mentor.photo ? (
            <Image src={mentor.photo} alt="" fill sizes="48px" className="object-cover" />
          ) : (
            initials(mentor.name)
          )}
        </div>
        <div>
          <h3 className="text-[17px] font-semibold leading-snug">{mentor.name}</h3>
          <p className="text-[14px] text-muted-foreground">{mentor.role}</p>
        </div>
      </div>
      <p className="text-[14px] text-muted-foreground">
        {[...mentor.expertise, ...mentor.industries].join(" · ")}
      </p>
      <div className="mt-auto">
        <Tag>{mentor.supports}</Tag>
      </div>
    </article>
  );
}

export function MentorSection() {
  const { d } = useLang();

  return (
    <Section id="mentors" title={d.mentors.title} sub={d.mentors.paragraph}>
      <Reveal className={cn(cardClasses, "gap-6 md:p-8")}>
        <p className="text-[17px] font-semibold">{d.mentors.listTitle}</p>
        <ul className="grid gap-3 md:grid-cols-2">
          {d.mentors.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-[15px] leading-[22px]">
              <Check className="mt-0.5 size-[18px] shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
          <ButtonLink href="/join?as=mentor" className="shrink-0">
            {d.mentors.cta}
          </ButtonLink>
          <p className="max-w-lg text-[14px] text-muted-foreground">{d.mentors.note}</p>
        </div>
      </Reveal>

      {mentors.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {mentors.map((mentor) => (
            <MentorCard key={`${mentor.name}-${mentor.role}`} mentor={mentor} />
          ))}
        </div>
      ) : null}
    </Section>
  );
}
