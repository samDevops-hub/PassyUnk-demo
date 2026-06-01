import type { Metadata } from "next";
import "./globals.css";
import { ConceptBanner } from "@/components/ConceptBanner";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Passyunk Avenue — Concept redesign",
  description:
    "Mobile-first concept site for Passyunk Avenue London. Not affiliated with the business.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans">
        <ConceptBanner />
        <Header />
        <main className="flex-1 pb-safe-nav">{children}</main>
        <MobileNav />
      </body>
    </html>
  );
}
