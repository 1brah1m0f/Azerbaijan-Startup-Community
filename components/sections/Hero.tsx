"use client";

import Image from "next/image";
import { SiteNav } from "@/components/layout/SiteNav";
import { useLang } from "@/components/providers/LangProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { LandingContainer } from "@/components/ui/LandingContainer";
import { partners } from "@/data/partners";
import { cn } from "@/lib/cn";

/** Fade-and-rise on first paint; the delay is set per line. */
const enter =
  "translate-y-0 opacity-100 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none starting:translate-y-3 starting:opacity-0";
const fade =
  "pointer-events-none absolute opacity-100 transition-opacity duration-1000 ease-out delay-200 motion-reduce:transition-none starting:opacity-0";

export function Hero() {
  const { d } = useLang();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden bg-background"
    >
      <div className={cn(fade, "right-0 top-0 aspect-408/336 w-[33.33vw] md:hidden")}>
        <Image
          src="/landing/hero-rocket-mobile.png"
          alt=""
          fill
          className="object-contain"
          priority
          sizes="33vw"
        />
      </div>

      <LandingContainer className="absolute inset-x-0 top-6 z-20 flex md:top-8 md:justify-end">
        <SiteNav />
      </LandingContainer>

      <LandingContainer className="relative flex flex-1 flex-col pt-[90px] pb-10 md:pb-[100px] md:pt-[100px]">
        <div className="relative">
          <div className="relative z-10 flex max-w-[700px] flex-col gap-[30px]">
            <BrandLogo priority className={cn(enter, "h-8 self-start md:h-11")} />

            <div className="flex flex-col gap-9">
              <h1
                className={cn(
                  enter,
                  "text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground delay-100 md:text-6xl md:leading-[1.1] md:tracking-[-1.28px]",
                )}
              >
                {d.hero.title}
              </h1>
              <p
                className={cn(
                  enter,
                  "max-w-[699px] text-lg leading-[1.44] tracking-[-0.4px] text-muted-foreground delay-200 md:text-xl md:leading-[1.44]",
                )}
              >
                {d.hero.description}
              </p>

              <div className={cn(enter, "flex flex-wrap items-center gap-2 delay-300")}>
                <ButtonLink href="/join">{d.hero.joinNow}</ButtonLink>
                <a
                  href="#startups"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-card px-5 py-2.5 text-[15px] font-medium leading-[22px] text-foreground transition-opacity hover:opacity-80"
                >
                  <Image
                    src="/landing/browse-startups-icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="rotate-180 transition-transform duration-200 ease-out group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    aria-hidden
                  />
                  {d.hero.browseStartups}
                </a>
              </div>
            </div>
          </div>

          <div
            className={cn(
              fade,
              "right-[-100px] top-0 hidden h-[550px] w-[min(488px,38vw)] md:block",
            )}
          >
            <Image
              src="/landing/hero-rocket.png"
              alt=""
              fill
              className="object-contain object-top-right"
              priority
              sizes="488px"
            />
          </div>
        </div>

        <div
          className={cn(
            enter,
            "mt-auto flex w-full flex-col gap-7 pt-16 delay-500 md:flex-row md:items-center md:gap-[34px]",
          )}
        >
          <p className="shrink-0 whitespace-nowrap text-[15px] leading-[22px] text-muted-foreground">
            {d.partners.title}
          </p>
          <div className="flex w-full flex-wrap items-center justify-between gap-6 md:flex-1 md:gap-[50px]">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] font-medium leading-[22px] text-foreground opacity-30 transition-opacity duration-200 hover:opacity-100"
              >
                {partner.name}
              </a>
            ))}
          </div>
        </div>
      </LandingContainer>
    </section>
  );
}
