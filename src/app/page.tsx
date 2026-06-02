import { EventsStrip } from "@/components/EventsStrip";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LocationScroller } from "@/components/LocationScroller";
import { PillarBento } from "@/components/PillarBento";
import { PortfolioStrip } from "@/components/PortfolioStrip";
import { SocialProof } from "@/components/SocialProof";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PortfolioStrip />
      <LocationScroller />
      <PillarBento />
      <EventsStrip />
      <SocialProof />
      <Footer />
    </>
  );
}
