import type { Metadata } from "next";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GoalCards } from "@/components/sections/GoalCards";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { MomentumScene } from "@/components/sections/MomentumScene";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview";
import { TrainerPreview } from "@/components/sections/TrainerPreview";
import { TrustBar } from "@/components/sections/TrustBar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Personal Training in Singapore | ${siteConfig.shortName}`,
  description:
    "Personalised personal training and online coaching designed around your goals, experience, and lifestyle.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <GoalCards />
      <MomentumScene />
      <ServicesPreview />
      <HowItWorks />
      <TrainerPreview />
      <TestimonialsPreview />
      <FAQPreview />
      <FinalCTA />
    </>
  );
}
