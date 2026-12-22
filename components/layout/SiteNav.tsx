"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/components/providers/LangProvider";
import { useModal } from "@/components/providers/ModalProvider";
import { cn } from "@/lib/cn";

const item =
  "text-sm text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground whitespace-nowrap";

/** About, log in and the language switch — shared by the hero and the header. */
export function SiteNav({ className }: { className?: string }) {
  const { d, lang, toggleLang } = useLang();
  const { openLogin } = useModal();
  const [signedIn, setSignedIn] = useState(false);

  // Asked for from the browser so the page itself stays statically rendered.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { signedIn?: boolean } | null) => {
        if (!cancelled) setSignedIn(Boolean(body?.signedIn));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <nav className={cn("flex items-center gap-4 sm:gap-6", className)}>
      <Link href="/about" className={item}>
        {d.nav.about}
      </Link>
      {signedIn ? (
        // A full load: the page is rendered per member on the server.
        <a href="/account" className={item}>
          {d.account.title}
        </a>
      ) : (
        <button type="button" className={item} onClick={() => openLogin("startup")}>
          {d.nav.login}
        </button>
      )}
      <button
        type="button"
        onClick={toggleLang}
        aria-label={d.nav.switchLang}
        className={cn(item, "inline-flex items-center gap-1.5 font-medium")}
      >
        <Image src="/landing/change-language.svg" alt="" width={16} height={16} aria-hidden />
        {lang === "az" ? "EN" : "AZ"}
      </button>
    </nav>
  );
}
