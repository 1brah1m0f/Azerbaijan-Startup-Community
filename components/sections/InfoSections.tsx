"use client";

import type { ComponentType } from "react";
import { useLang } from "@/components/providers/LangProvider";
import {
  Academic,
  Calendar,
  Chat,
  Exchange,
  Eye,
  Globe,
  Handshake,
  Ticket,
  Users,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section, cardClasses } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

type Card = {
  key: string;
  title: string;
  text: string;
  Icon?: ComponentType<{ className?: string }>;
};

function CardGrid({ cards, columns }: { cards: Card[]; columns: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-5 md:gap-6", columns)}>
      {cards.map(({ key, title, text, Icon }, index) => (
        <Reveal key={key} delay={(index % 3) * 70} className="h-full">
          <article className={cn(cardClasses, "gap-4")}>
            {Icon ? (
              <div className="flex size-11 items-center justify-center rounded-xl bg-secondary">
                <Icon className="size-5 text-foreground" />
              </div>
            ) : null}
            <div className="flex flex-col gap-1.5">
              <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.3px] text-foreground">
                {title}
              </h3>
              <p className="text-[14px] leading-normal text-muted-foreground">
                {text}
              </p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function Stage() {
  const { d } = useLang();
  const { idea, building, growing } = d.stage.cards;
  return (
    <Section id="stage" title={d.stage.title}>
      <CardGrid
        columns="md:grid-cols-3"
        cards={[
          { key: "idea", ...idea },
          { key: "building", ...building },
          { key: "growing", ...growing },
        ]}
      />
    </Section>
  );
}

export function StartupValue() {
  const { d } = useLang();
  const { people, experience, access, visibility } = d.why.cards;
  return (
    <Section id="why" title={d.why.title}>
      <CardGrid
        columns="sm:grid-cols-2 lg:grid-cols-4"
        cards={[
          { key: "people", Icon: Users, ...people },
          { key: "experience", Icon: Academic, ...experience },
          { key: "access", Icon: Ticket, ...access },
          { key: "visibility", Icon: Eye, ...visibility },
        ]}
      />
    </Section>
  );
}

export function Opportunities() {
  const { d } = useLang();
  const c = d.opportunities.cards;
  return (
    <Section id="opportunities" title={d.opportunities.title}>
      <CardGrid
        columns="sm:grid-cols-2 lg:grid-cols-3"
        cards={[
          { key: "mentorship", Icon: Academic, ...c.mentorship },
          { key: "community", Icon: Chat, ...c.community },
          { key: "corporate", Icon: Exchange, ...c.corporate },
          { key: "investor", Icon: Handshake, ...c.investor },
          { key: "events", Icon: Calendar, ...c.events },
          { key: "global", Icon: Globe, ...c.global },
        ]}
      />
    </Section>
  );
}
