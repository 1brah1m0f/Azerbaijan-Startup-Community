"use client";

import Image from "next/image";
import { useLang } from "@/components/providers/LangProvider";
import { Reveal } from "@/components/ui/Reveal";
import { Section, cardClasses } from "@/components/ui/Section";
import { partners } from "@/data/partners";
import { cn } from "@/lib/cn";

export function Partners() {
  const { d } = useLang();

  return (
    <Section id="partners" title={d.partners.title}>
      <div className="grid grid-cols-2 gap-5 md:gap-6 lg:grid-cols-4">
        {partners.map((partner, index) => (
          <Reveal key={partner.name} delay={index * 70}>
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(cardClasses, "group items-center justify-center gap-3")}
            >
              <div className="relative h-12 w-full">
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  fill
                  sizes="200px"
                  className="object-contain opacity-60 grayscale transition-[filter,opacity] duration-500 ease-soft group-hover:opacity-100 group-hover:grayscale-0"
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {partner.name}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
