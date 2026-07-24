import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownRight, Check, Quote } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { resultCategories, testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Client Results",
  description:
    "Explore fictional showcase client stories focused on strength, confidence, consistency, and technique.",
  alternates: {
    canonical: "/results",
  },
};

const storyThemes = [
  {
    section: "bg-background text-[#1c2b2c]",
    accent: "bg-primary text-white",
    muted: "text-text-secondary",
  },
  {
    section: "scan-surface bg-[#172a2f] text-white",
    accent: "bg-primary text-white",
    muted: "text-white/65",
  },
  {
    section: "bg-[#dfe4e1] text-[#1c2b2c]",
    accent: "bg-[#1c2b2c] text-white",
    muted: "text-[#1c2b2c]/70",
  },
];

export default function ResultsPage() {
  return (
    <>
      <PageHero
        copy="Progress is personal. These client stories focus on strength, confidence, movement quality, and building a routine that lasts."
        eyebrow="Client stories"
        ghost="Results"
        image="/images/client-mei-lin.webp"
        imageAlt="Client training with a kettlebell in a bright gym."
        imageClassName="object-[center_24%]"
        title="Progress you can feel."
      />

      <AnimatedSection className="overflow-hidden border-b border-white/15 bg-[#172a2f] py-5 text-white">
        <div className="marquee-track flex min-w-max">
          {[...resultCategories, ...resultCategories].map((category, index) => (
            <div
              className="flex items-center gap-5 px-6 font-display text-lg font-black uppercase"
              key={`${category.id}-${index}`}
            >
              {category.label}
              <span className="size-2 bg-primary" aria-hidden="true" />
            </div>
          ))}
        </div>
      </AnimatedSection>

      {testimonials.map((testimonial, index) => {
        const theme = storyThemes[index % storyThemes.length];
        const reversed = index % 2 === 1;

        return (
          <AnimatedSection
            as="article"
            className={`overflow-hidden border-b border-[#1c2b2c] py-20 lg:py-28 ${theme.section}`}
            key={testimonial.id}
          >
            <Container
              className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-20 ${
                reversed ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="visual-canvas relative min-h-[560px] sm:min-h-[720px]">
                <div className="tech-panel absolute inset-y-0 left-0 right-8 overflow-hidden border border-[#1c2b2c] shadow-[14px_14px_0_currentColor]">
                  {testimonial.image ? (
                    <Image
                      alt={`${testimonial.name} completing a strength exercise.`}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 46vw, 92vw"
                      src={testimonial.image}
                      unoptimized
                    />
                  ) : null}
                </div>
                <div
                  className={`goal-float goal-float-${index + 1} absolute bottom-[8%] right-0 max-w-[230px] border border-[#1c2b2c] p-5 shadow-[7px_7px_0_#1c2b2c] ${theme.accent}`}
                >
                  <p className="text-[10px] font-black uppercase">Focus</p>
                  <p className="mt-2 font-display text-3xl font-black capitalize leading-none">
                    {testimonial.resultCategory}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between border-b border-current/25 pb-5">
                  <span className="font-display text-xl font-black">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-black uppercase">
                    {testimonial.service}
                  </span>
                </div>
                <Quote
                  aria-hidden="true"
                  className="mt-8 size-10 text-primary"
                />
                <blockquote className="mt-6 font-display text-[clamp(2rem,4vw,4rem)] font-black leading-[1.02] text-balance">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-8 flex items-end justify-between gap-5">
                  <div>
                    <p className="font-display text-2xl font-black">
                      {testimonial.name}
                    </p>
                    <p className={`mt-1 text-sm ${theme.muted}`}>
                      Client story / {testimonial.date}
                    </p>
                  </div>
                  <ArrowDownRight aria-hidden="true" className="size-8" />
                </div>

                <div className="mt-10 grid gap-6 border-t border-current/25 pt-7">
                  <StoryDetail
                    copy={testimonial.startingChallenge}
                    label="Starting point"
                    mutedClass={theme.muted}
                  />
                  <StoryDetail
                    copy={testimonial.coachingExperience}
                    label="Coaching experience"
                    mutedClass={theme.muted}
                  />
                  <StoryDetail
                    copy={testimonial.result}
                    label="Progress"
                    mutedClass={theme.muted}
                  />
                </div>
              </div>
            </Container>
          </AnimatedSection>
        );
      })}

      <AnimatedSection className="scan-surface bg-[#172a2f] py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase text-primary">
                What progress can mean
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.7rem,5.8vw,6rem)] font-black leading-[0.88] text-balance">
                More than a number.
              </h2>
            </div>
            <div className="grid border-t border-white/25 sm:grid-cols-2">
              {resultCategories.map((category) => (
                <article
                  className="border-b border-white/25 p-6 sm:odd:border-r"
                  key={category.id}
                >
                  <span className="grid size-8 place-items-center bg-primary text-white">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-black">
                    {category.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {category.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </AnimatedSection>

      <FinalCTA
        copy="Start with a consultation and build a coaching plan around the kind of progress that matters to you."
        title="Write your next chapter."
      />
    </>
  );
}

function StoryDetail({
  label,
  copy,
  mutedClass,
}: {
  label: string;
  copy: string;
  mutedClass: string;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[150px_1fr]">
      <p className="text-[10px] font-black uppercase">{label}</p>
      <p className={`text-sm leading-7 ${mutedClass}`}>{copy}</p>
    </div>
  );
}
