import type { Metadata, Viewport } from "next";
import { Geologica, Inter } from "next/font/google";
import { LangProvider } from "@/components/providers/LangProvider";
import { ModalProvider } from "@/components/providers/ModalProvider";
import { az } from "@/locales/az";
import "./globals.css";

// latin-ext carries ə, ğ, ş and ı, which the Azerbaijani copy needs.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: az.meta.title,
  description: az.meta.description,
  icons: { icon: "/logos/asc-logo-tight.png" },
  openGraph: {
    title: az.meta.title,
    description: az.meta.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eaeaeb",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="az"
      className={`${inter.variable} ${geologica.variable} light h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <LangProvider>
          <ModalProvider>{children}</ModalProvider>
        </LangProvider>
      </body>
    </html>
  );
}
