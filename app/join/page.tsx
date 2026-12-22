import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LoginModal } from "@/components/modal/LoginModal";
import { JoinTabs, type JoinTab } from "@/components/sections/JoinTabs";

export const metadata: Metadata = {
  title: "Qoşul — Azerbaijan Startup Community",
};

const TABS: readonly JoinTab[] = ["startup", "mentor", "business"];

/** `/join?as=mentor` opens the mentor form directly; startup is the default. */
export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ as?: string }>;
}) {
  const { as } = await searchParams;
  const tab = TABS.find((item) => item === as) ?? "startup";

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <JoinTabs tab={tab} />
      </main>
      <Footer />
      <LoginModal />
    </>
  );
}
