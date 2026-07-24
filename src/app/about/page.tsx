import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { trainer } from "@/data/trainer";

export const metadata: Metadata = {
  title: "About Adrian Lim",
  description:
    "Meet Adrian Lim and learn about his practical, supportive approach to strength and movement coaching.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  "Clear instruction",
  "Sustainable progression",
  "Safe technique",
  "Realistic planning",
  "Open communication",
  "No judgement",
];

const expectations = [
  "A plan based on your goals",
  "Clear exercise explanations",
  "Progressions matched to your ability",
  "Honest, useful feedback",
  "Regular programme reviews",
  "A supportive training environment",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        accent="coral"
        copy="Meet Adrian Lim, the coach behind Form & Focus, and discover the calm, practical approach that shapes every session."
        eyebrow="About"
        ghost="Adrian"
        image="/images/training-action-v2.webp"
        imageAlt="A personal trainer coaching a client through a strength movement."
        title="Strong coaching. Zero ego."
      />

      <AnimatedSection className="overflow-hidden bg-[#dfe4e1] py-20 text-[#1c2b2c] lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <div className="visual-canvas relative min-h-[560px] sm:min-h-[700px]">
            <div className="tech-panel absolute inset-y-0 left-0 right-8 overflow-hidden border border-[#1c2b2c] shadow-[14px_14px_0_#1c2b2c]">
              <Image
                alt="Adrian Lim coaching a client during a strength session."
                className="object-cover object-[78%_center]"
                fill
                sizes="(min-width: 1024px) 48vw, 92vw"
                src={trainer.image}
                unoptimized
              />
            </div>
            <div className="goal-float goal-float-1 absolute right-0 top-[12%] border border-[#1c2b2c] bg-primary p-5 text-white shadow-[7px_7px_0_#1c2b2c]">
              <p className="text-[10px] font-black uppercase">Experience</p>
              <p className="mt-2 font-display text-4xl font-black">
                {trainer.yearsExperience}
              </p>
            </div>
            <div className="goal-float goal-float-3 absolute bottom-[8%] left-0 max-w-[240px] border border-white/25 bg-[#1c2b2c] p-5 text-white shadow-[7px_7px_0_#3d7468]">
              <p className="text-[10px] font-black uppercase text-primary">
                Based in
              </p>
              <p className="mt-2 font-display text-2xl font-black leading-tight">
                {trainer.location}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-black uppercase">Trainer story</p>
            <h2 className="mt-5 font-display text-[clamp(3rem,5.8vw,6.2rem)] font-black leading-[0.88] text-balance">
              {trainer.name}
            </h2>
            <p className="mt-4 text-lg font-black">{trainer.title}</p>
            <div className="mt-8 grid gap-5 border-t border-[#1c2b2c] pt-7 text-base leading-8 text-[#1c2b2c]/75">
              {trainer.biography.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Button
              className="mt-8 border-[#1c2b2c] bg-transparent hover:bg-[#1c2b2c] hover:text-white"
              href="/book"
              variant="secondary"
            >
              Train with Adrian
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </Container>
      </AnimatedSection>

      <AnimatedSection className="scan-surface bg-[#172a2f] py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-black uppercase text-primary">
                Qualified to coach
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.7rem,5.6vw,5.8rem)] font-black leading-[0.9] text-balance">
                Credentials that back the craft.
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-white/65">
                Strong coaching blends practical experience with continued
                education in movement, safety, and sustainable habits.
              </p>
            </div>
            <div className="border-t border-white/25">
              {trainer.qualifications.map((qualification, index) => (
                <article
                  className="group flex items-center gap-5 border-b border-white/25 py-6"
                  key={qualification}
                >
                  <span className="font-display text-lg font-black text-primary">
                    0{index + 1}
                  </span>
                  <ShieldCheck
                    aria-hidden="true"
                    className="size-6 text-primary"
                  />
                  <h3 className="font-display text-xl font-black transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                    {qualification}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </AnimatedSection>

      <AnimatedSection className="bg-background py-20 lg:py-28">
        <Container>
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase text-accent">
                The coaching standard
              </p>
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.8rem,6vw,6.2rem)] font-black leading-[0.88] text-balance">
                Challenge without confusion.
              </h2>
            </div>
            <p className="text-lg leading-8 text-text-secondary">
              {trainer.philosophy}
            </p>
          </div>

          <div className="grid border-t border-[#1c2b2c] sm:grid-cols-2">
            <ValueList items={principles} title="How Adrian coaches" />
            <ValueList items={expectations} title="What you can expect" />
          </div>
        </Container>
      </AnimatedSection>

      <FinalCTA
        copy="Book a consultation to talk through your goals, training experience, and the kind of support that would help."
        title="Ready to train with clarity?"
      />
    </>
  );
}

function ValueList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-b border-[#1c2b2c] py-8 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
      <h3 className="font-display text-2xl font-black">{title}</h3>
      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <div className="flex items-center gap-3" key={item}>
            <span className="grid size-7 shrink-0 place-items-center bg-primary text-white">
              <Check aria-hidden="true" className="size-4" />
            </span>
            <span className="font-bold">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
