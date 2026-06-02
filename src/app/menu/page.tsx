import { Footer } from "@/components/Footer";
import { InteractiveMenu } from "@/components/InteractiveMenu";
import { PageHero } from "@/components/PageHero";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu — Passyunk concept",
  description: "Interactive menu with category filters and search.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        label="Philly favourites"
        title="MENU"
        description="Filter by category or search — tap-friendly for mobile."
      />
      <section className="site-container py-10 sm:py-14">
        <InteractiveMenu />
        <p className="mt-10 text-center">
          <Link
            href="/book"
            className="inline-flex rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-white hover:bg-brand-red-dark"
          >
            Book a table →
          </Link>
        </p>
      </section>
      <Footer />
    </>
  );
}
