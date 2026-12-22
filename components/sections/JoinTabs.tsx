"use client";

import Link from "next/link";
import { useLang } from "@/components/providers/LangProvider";
import { LandingContainer } from "@/components/ui/LandingContainer";
import { cn } from "@/lib/cn";
import { BusinessForm } from "./BusinessForm";
import { MentorForm } from "./MentorForm";
import { StartupForm } from "./StartupForm";

export type JoinTab = "startup" | "mentor" | "business";

export function JoinTabs({ tab }: { tab: JoinTab }) {
  const { d } = useLang();
  const tabs: { id: JoinTab; label: string }[] = [
    { id: "startup", label: d.join.startup },
    { id: "mentor", label: d.join.mentor },
    { id: "business", label: d.join.business },
  ];

  return (
    <LandingContainer className="flex flex-col gap-8 py-10 md:gap-[50px] md:py-[75px]">
      <nav className="flex w-fit gap-1 rounded-card bg-foreground/5 p-1">
        {tabs.map(({ id, label }) => (
          <Link
            key={id}
            href={`/join?as=${id}`}
            scroll={false}
            aria-current={tab === id ? "page" : undefined}
            className={cn(
              "rounded-md px-4 py-2 text-[15px] font-medium leading-[22px] transition-colors duration-150",
              tab === id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </Link>
        ))}
      </nav>

      {tab === "startup" ? <StartupForm /> : null}
      {tab === "mentor" ? <MentorForm /> : null}
      {tab === "business" ? <BusinessForm /> : null}
    </LandingContainer>
  );
}
