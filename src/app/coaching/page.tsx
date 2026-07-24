import type { Metadata } from "next";
import { ArrowRight, Check, MessageCircleQuestion } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { serviceComparison, services } from "@/data/services";

export const metadata: Metadata = {
  title: "Coaching Options",
  description:
    "Compare six personal training, movement, partner, and online coaching options in Singapore.",
  alternates: {
    canonical: "/coaching",
  },
};

const process = [
  {
    title: "Choose",
    copy: "Pick a starting point or ask Adrian for a recommendation.",
  },
  {
    title: "Discuss",
    copy: "Talk through your goals, schedule, experience, and support needs.",
  },
  {
    title: "Train",
    copy: "Follow a clear format with feedback that matches your coaching plan.",
  },
  {
    title: "Review",
    copy: "Measure what matters and adjust the plan as your training evolves.",
  },
];

export default function CoachingPage() {
  return (
    <>
      <PageHero
        copy="Choose a coaching format based on how you prefer to train, how much support you want, and the life your programme needs to fit."
        eyebrow="Coaching"
        ghost="Options"
        image="/images/equipment-detail-v2.webp"
        imageAlt="Dumbbell and training equipment in a bright gym."
        title="Support that moves with you."
      />

      {services.map((service, index) => {
        const dark = index % 2 === 1;

        return (
          <AnimatedSection
            as="section"
            className={
              dark
                ? "scan-surface overflow-hidden border-b border-[#1c2b2c] bg-[#172a2f] py-20 text-white lg:py-28"
                : "overflow-hidden border-b border-[#1c2b2c] bg-background py-20 text-text-primary lg:py-28"
            }
            id={service.id}
            key={service.id}
          >
            <Container>
              <div className="grid gap-10 border-b border-current/20 pb-12 lg:grid-cols-[150px_1fr_0.6fr] lg:items-end">
                <p
                  className={
                    dark
                      ? "font-display text-8xl font-black text-white/15"
                      : "font-display text-8xl font-black text-[#1c2b2c]/10"
                  }
                >
                  0{index + 1}
                </p>
                <div>
                  <p
                    className={
                      dark
                        ? "text-xs font-black uppercase text-primary"
                        : "text-xs font-black uppercase text-accent"
                    }
                  >
                    {service.priceLabel}
                  </p>
                  <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,5vw,5.4rem)] font-black leading-[0.9] text-balance">
                    {service.name}
                  </h2>
                </div>
                <div>
                  <p
                    className={
                      dark
                        ? "leading-8 text-white/70"
                        : "leading-8 text-text-secondary"
                    }
                  >
                    {service.fullDescription}
                  </p>
                  <Button
                    className="mt-6"
                    href="/book"
                    variant={dark ? "inverse" : "primary"}
                  >
                    {service.id === "consultation"
                      ? "Book a consultation"
                      : "Start your enquiry"}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-10 grid gap-8 lg:grid-cols-3">
                <InfoBlock dark={dark} items={service.audience} title="Best for" />
                <InfoBlock dark={dark} items={service.features} title="Included" />
                <InfoBlock dark={dark} items={service.howItWorks} title="How it works" />
              </div>

              <div className="mt-10 grid gap-5 border-t border-current/20 pt-8 sm:grid-cols-3">
                <Fact dark={dark} label="Format" value={service.format} />
                <Fact dark={dark} label="Duration" value={service.duration} />
                <Fact dark={dark} label="Communication" value={service.communication} />
              </div>

              <div
                className={
                  dark
                    ? "mt-10 flex gap-4 border border-white/20 bg-white/10 p-6"
                    : "mt-10 flex gap-4 border border-[#1c2b2c] bg-primary p-6 text-white"
                }
              >
                <MessageCircleQuestion
                  aria-hidden="true"
                  className="mt-1 size-6 shrink-0"
                />
                <div>
                  <h3 className="font-display text-xl font-black">
                    {service.faqQuestion}
                  </h3>
                  <p
                    className={
                      dark
                        ? "mt-2 leading-7 text-white/70"
                        : "mt-2 leading-7 text-white/75"
                    }
                  >
                    {service.faqAnswer}
                  </p>
                </div>
              </div>
            </Container>
          </AnimatedSection>
        );
      })}

      <AnimatedSection className="overflow-hidden bg-[#dfe4e1] py-20 text-[#1c2b2c] lg:py-28">
        <Container>
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase">At a glance</p>
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,6vw,6.2rem)] font-black leading-[0.88] text-balance">
                Compare the support.
              </h2>
            </div>
            <p className="text-lg leading-8 text-[#1c2b2c]/70">
              Compare the three flagship coaching pathways, then explore the
              specialist programmes above.
            </p>
          </div>

          <div className="border-y border-[#1c2b2c]">
            <div className="hidden grid-cols-4 border-b border-[#1c2b2c] text-xs font-black uppercase lg:grid">
              <div className="p-4">Feature</div>
              <div className="p-4">Consultation</div>
              <div className="p-4">Personal training</div>
              <div className="p-4">Online coaching</div>
            </div>
            {serviceComparison.map((row) => (
              <div
                className="grid gap-2 border-b border-[#1c2b2c]/40 py-5 last:border-b-0 lg:grid-cols-4 lg:gap-0 lg:py-0"
                key={row.label}
              >
                <div className="font-black lg:p-4">{row.label}</div>
                <ComparisonValue label="Consultation" value={row.consultation} />
                <ComparisonValue
                  label="Personal training"
                  value={row.personalTraining}
                />
                <ComparisonValue label="Online coaching" value={row.onlineCoaching} />
              </div>
            ))}
          </div>
        </Container>
      </AnimatedSection>

      <AnimatedSection className="scan-surface bg-[#172a2f] py-20 text-white lg:py-28">
        <Container>
          <p className="text-xs font-black uppercase text-primary">
            From enquiry to progress
          </p>
          <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,6vw,6rem)] font-black leading-[0.88] text-balance">
            The process stays clear.
          </h2>
          <div className="mt-14 border-t border-white/25">
            {process.map((item, index) => (
              <article
                className="group grid gap-4 border-b border-white/25 py-7 sm:grid-cols-[90px_0.65fr_1fr] sm:items-center sm:gap-8"
                key={item.title}
              >
                <span className="font-display text-xl font-black text-primary">
                  0{index + 1}
                </span>
                <h3 className="font-display text-4xl font-black transition-transform duration-300 group-hover:translate-x-3">
                  {item.title}
                </h3>
                <p className="max-w-xl leading-7 text-white/65">{item.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </AnimatedSection>

      <FinalCTA
        copy={`Book a 30-minute consultation and get a recommendation based on your goals, experience, and schedule.`}
        title="Not sure where to start?"
      />
    </>
  );
}

function InfoBlock({
  title,
  items,
  dark,
}: {
  title: string;
  items: string[];
  dark: boolean;
}) {
  return (
    <div className="border-t border-current/25 pt-5">
      <h3 className="font-display text-2xl font-black">{title}</h3>
      <ul className="mt-5 grid gap-4">
        {items.map((item) => (
          <li
            className={
              dark
                ? "flex gap-3 text-sm leading-6 text-white/70"
                : "flex gap-3 text-sm leading-6 text-text-secondary"
            }
            key={item}
          >
            <Check
              aria-hidden="true"
              className={
                dark
                  ? "mt-1 size-4 shrink-0 text-primary"
                  : "mt-1 size-4 shrink-0 text-primary"
              }
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Fact({
  label,
  value,
  dark,
}: {
  label: string;
  value: string;
  dark: boolean;
}) {
  return (
    <div>
      <p
        className={
          dark
            ? "text-[10px] font-black uppercase text-primary"
            : "text-[10px] font-black uppercase text-accent"
        }
      >
        {label}
      </p>
      <p className={dark ? "mt-2 text-sm text-white/70" : "mt-2 text-sm text-text-secondary"}>
        {value}
      </p>
    </div>
  );
}

function ComparisonValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="lg:p-4">
      <span className="mr-2 text-[10px] font-black uppercase lg:hidden">
        {label}:
      </span>
      <span className="text-sm">{value}</span>
    </div>
  );
}
