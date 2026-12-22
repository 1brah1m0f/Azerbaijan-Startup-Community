import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LandingContainer } from "@/components/ui/LandingContainer";
import { SiteNav } from "./SiteNav";

/** Header of the inner pages. The home page carries its logo in the hero. */
export function Header() {
  return (
    <header className="border-b border-border">
      <LandingContainer className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <BrandLogo priority className="h-8" />
        </Link>
        <SiteNav />
      </LandingContainer>
    </header>
  );
}
