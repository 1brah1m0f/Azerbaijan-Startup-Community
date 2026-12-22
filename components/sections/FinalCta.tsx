"use client";

import { useLang } from "@/components/providers/LangProvider";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, cardClasses } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

export function FinalCta() {
  const { d } = useLang();
  const paths = [
    { href: "/join", copy: d.finalCta.startup },
    { href: "/join?as=mentor", copy: d.finalCta.mentor },
  ];

  return (
    <Section id="join" title={d.finalCta.title}>
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {paths.map(({ href, copy }, index) => (
          <Reveal key={href} delay={index * 70} className="h-full">
            <div className={cn(cardClasses, "items-start gap-6 md:p-8")}>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-2xl font-semibold tracking-[-0.5px]">{copy.title}</h3>
                <p className="text-[15px] leading-[22px] text-muted-foreground">
                  {copy.text}
                </p>
              </div>
              <ButtonLink href={href} className="mt-auto">
                {copy.cta}
              </ButtonLink>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
