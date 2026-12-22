import { Footer } from "@/components/layout/Footer";
import { LoginModal } from "@/components/modal/LoginModal";
import { Events } from "@/components/sections/Events";
import { Hero } from "@/components/sections/Hero";
import { Startups } from "@/components/sections/Startups";

export default function Page() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <Hero />
        <Startups />
        <Events />
      </main>
      <Footer />
      <LoginModal />
    </>
  );
}
