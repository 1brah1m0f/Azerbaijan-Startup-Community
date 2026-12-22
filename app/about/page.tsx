import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LoginModal } from "@/components/modal/LoginModal";
import { FinalCta } from "@/components/sections/FinalCta";
import {
  Opportunities,
  Stage,
  StartupValue,
} from "@/components/sections/InfoSections";
import { MentorSection } from "@/components/sections/MentorSection";
import { Partners } from "@/components/sections/Partners";
import { Team } from "@/components/sections/Team";

export const metadata: Metadata = {
  title: "Haqqımızda — Azerbaijan Startup Community",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <Stage />
        <StartupValue />
        <MentorSection />
        <Opportunities />
        <Partners />
        <Team />
        <FinalCta />
      </main>
      <Footer />
      <LoginModal />
    </>
  );
}
