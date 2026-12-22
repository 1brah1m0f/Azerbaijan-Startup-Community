"use client";

import Image from "next/image";
import { useLang } from "@/components/providers/LangProvider";
import { LandingContainer } from "@/components/ui/LandingContainer";

const SOCIAL = [
  {
    href: "https://www.instagram.com/azerbaijanstartupcommunity_",
    icon: "/landing/instagram.svg",
    label: "Instagram",
  },
  {
    href: "https://www.linkedin.com/company/azerbaijan-start-up-community",
    icon: "/landing/linkedin.svg",
    label: "LinkedIn",
  },
] as const;

export function Footer() {
  const { d } = useLang();

  return (
    <footer className="mt-auto border-t border-border bg-background">
      <LandingContainer className="flex flex-col items-center gap-5 py-5 md:flex-row md:justify-between">
        <div className="flex items-center gap-5 md:gap-10">
          {SOCIAL.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="transition-[opacity,transform] duration-200 ease-soft hover:-translate-y-0.5 hover:opacity-80 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Image src={social.icon} alt="" width={20} height={20} aria-hidden className="size-5" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-sm leading-[22px] tracking-[-0.14px] text-foreground">
          <span>{d.footer.poweredBy}</span>
          <Image src="/landing/LogoLuhive.svg" alt="" width={12} height={12} aria-hidden />
          <span className="font-brand text-base font-medium tracking-[-0.64px]">
            Luhive
          </span>
        </div>
      </LandingContainer>
    </footer>
  );
}
