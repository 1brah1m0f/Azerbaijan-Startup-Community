import type { ReactNode } from "react";
import { LandingContainer } from "./LandingContainer";
import { Reveal } from "./Reveal";

/** The left-aligned heading block and spacing every page section shares. */
export function Section({
  id,
  title,
  sub,
  children,
}: {
  id?: string;
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="bg-background py-10 md:py-[75px]">
      <LandingContainer className="flex flex-col gap-8 md:gap-[50px]">
        <Reveal className="flex max-w-[632px] flex-col gap-[14px]">
          <h2 className="text-[32px] font-semibold leading-[1.05] tracking-[-1.04px] text-foreground md:text-[52px]">
            {title}
          </h2>
          {sub ? (
            <p className="text-lg leading-[1.44] tracking-[-0.4px] text-muted-foreground md:text-xl">
              {sub}
            </p>
          ) : null}
        </Reveal>
        {children}
      </LandingContainer>
    </section>
  );
}

/** Bordered card with the design's quiet hairline edge. */
export const cardClasses =
  "flex h-full flex-col rounded-2xl border-2 border-hairline bg-background p-5 transition-colors duration-300 ease-soft hover:border-foreground/10";
