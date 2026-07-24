import type { Metadata } from "next";
import { ArrowDownRight } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { faqs } from "@/data/faqs";
import { groupBy } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about personal training, online coaching, bookings, payments, and exercise safety.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQPage() {
  const groupedFaqs = groupBy(faqs, (faq) => faq.category);

  return (
    <>
      <PageHero
        accent="coral"
        copy="Clear answers about starting training, choosing your coaching format, booking, payments, and staying safe."
        eyebrow="Frequently asked"
        ghost="Answers"
        image="/images/training-action-v2.webp"
        imageAlt="A trainer supporting a client during strength training."
        title="Ask everything."
      />

      <section className="overflow-hidden bg-background py-20 lg:py-28">
        <Container>
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase text-accent">
                Straight answers
              </p>
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,6vw,6.2rem)] font-black leading-[0.88] text-balance">
                Know before you go.
              </h2>
            </div>
            <p className="text-lg leading-8 text-text-secondary">
              No fitness jargon and no pressure. Here is what to expect before,
              during, and after you start.
            </p>
          </div>

          <div className="grid gap-20">
            {Object.entries(groupedFaqs).map(([category, items], index) => (
              <AnimatedSection
                as="section"
                className="relative grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16"
                delay={index * 0.04}
                key={category}
              >
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="font-display text-7xl font-black text-[#1c2b2c]/10">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="-mt-3 max-w-xs font-display text-3xl font-black leading-tight sm:text-4xl">
                    {category}
                  </h2>
                  <ArrowDownRight
                    aria-hidden="true"
                    className="mt-6 hidden size-9 text-accent lg:block"
                  />
                </div>
                <Accordion allowMultiple items={items} />
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA
        copy="Still deciding? Book a consultation and ask Adrian about your goals, schedule, or training setup."
        title="Still curious?"
      />
    </>
  );
}
