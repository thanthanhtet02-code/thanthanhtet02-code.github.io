import { ArrowDownRight } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    number: "01",
    title: "Talk",
    copy: "Tell us about your goals, experience, schedule, and what you want training to feel like.",
  },
  {
    number: "02",
    title: "Plan",
    copy: "Get a clear coaching recommendation built around your starting point and available time.",
  },
  {
    number: "03",
    title: "Train",
    copy: "Learn the movements, build confidence, and complete sessions with a clear purpose.",
  },
  {
    number: "04",
    title: "Progress",
    copy: "Review what is working and keep adapting the programme as you get stronger.",
  },
];

export function HowItWorks() {
  return (
    <AnimatedSection className="overflow-hidden bg-background py-20 lg:py-32">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-black uppercase text-accent">How it flows</p>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.7rem,5.8vw,6rem)] font-black leading-[0.9] text-balance">
              From first chat to forward motion.
            </h2>
          </div>
          <ArrowDownRight
            aria-hidden="true"
            className="hidden size-16 text-primary lg:block"
          />
        </div>

        <div className="border-t border-[#1c2b2c]">
          {steps.map((step) => (
            <article
              className="process-row group grid gap-4 border-b border-[#1c2b2c] py-7 transition-colors sm:grid-cols-[90px_0.65fr_1fr] sm:items-center sm:gap-8 lg:py-9"
              key={step.number}
            >
              <p className="font-display text-xl font-black text-accent">
                {step.number}
              </p>
              <h3 className="font-display text-4xl font-black transition-transform duration-300 group-hover:translate-x-3 sm:text-5xl">
                {step.title}
              </h3>
              <p className="max-w-xl leading-7 text-text-secondary">{step.copy}</p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
