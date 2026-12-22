"use client";

import Image from "next/image";
import { useLang } from "@/components/providers/LangProvider";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { team } from "@/data/team";

export function Team() {
  const { d } = useLang();

  return (
    <Section id="team" title={d.team.title} sub={d.team.sub}>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {team.map((member, index) => (
          <Reveal key={member.name} delay={index * 70}>
            <article className="group flex flex-col gap-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-secondary">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[18.8px] font-medium leading-[30px] tracking-[-0.376px]">
                  {member.name}
                </h3>
                <p className="text-[14px] font-medium">
                  {member.role} · {member.org}
                </p>
                <p className="text-[15px] leading-[22px] text-muted-foreground">
                  {d.team.bios[member.bioKey]}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
