"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Activity, Dumbbell, Repeat2, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { GoalCard } from "@/components/ui/GoalCard";

const goals = [
  {
    title: "Start with confidence",
    description:
      "Learn how to train safely, use equipment correctly, and follow a clear plan without feeling overwhelmed.",
    icon: ShieldCheck,
    marker: "01",
    className: "lg:mr-20 lg:-rotate-2",
  },
  {
    title: "Build useful strength",
    description:
      "Improve technique, develop full-body strength, and progress through a programme that adapts with you.",
    icon: Dumbbell,
    marker: "02",
    className: "lg:ml-24 lg:rotate-2",
  },
  {
    title: "Move with more energy",
    description:
      "Increase fitness, movement quality, and endurance through practical training that supports your lifestyle.",
    icon: Activity,
    marker: "03",
    className: "lg:mr-10 lg:rotate-1",
  },
  {
    title: "Make it stick",
    description:
      "Create a realistic routine with accountability, guidance, and regular progress reviews.",
    icon: Repeat2,
    marker: "04",
    className: "lg:ml-16 lg:-rotate-2",
  },
];

type Goal = (typeof goals)[number];

function GoalUnlock({
  goal,
  reduceMotion,
}: {
  goal: Goal;
  reduceMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.75 });
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    if (reduceMotion || !isInView) {
      return;
    }

    const unlockTimer = window.setTimeout(() => setIsUnlocked(true), 900);
    return () => window.clearTimeout(unlockTimer);
  }, [isInView, reduceMotion]);

  return (
    <div
      className="relative"
      ref={cardRef}
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={isInView ? "visible" : "hidden"}
          className="pointer-events-none absolute inset-x-3 top-1/2 z-20 -translate-y-1/2 sm:inset-x-10"
          initial="hidden"
          variants={{
            hidden: { opacity: 0, x: 72 },
            visible: {
              opacity: [0, 1, 1, 0],
              x: [72, 0, 0, -40],
              transition: {
                duration: 1.25,
                ease: [0.65, 0, 0.35, 1],
                times: [0, 0.18, 0.74, 1],
              },
            },
          }}
        >
          <div className="border-y border-[#1c2b2c]/25 bg-background/95 px-4 py-3 shadow-[5px_5px_0_rgba(28,43,44,0.12)] backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <motion.span
                className="grid size-8 shrink-0 place-items-center bg-primary text-white"
                variants={{
                  hidden: { rotate: -18, scale: 0.72 },
                  visible: {
                    rotate: 0,
                    scale: 1,
                    transition: {
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                <Dumbbell className="size-4" strokeWidth={2.4} />
              </motion.span>
              <div className="relative h-[3px] flex-1 overflow-hidden bg-border">
                <motion.span
                  className="absolute inset-0 origin-left bg-primary"
                  variants={{
                    hidden: { scaleX: 0 },
                    visible: {
                      scaleX: 1,
                      transition: {
                        duration: 0.86,
                        delay: 0.12,
                        ease: [0.65, 0, 0.35, 1],
                      },
                    },
                  }}
                />
              </div>
              <span className="shrink-0 text-[10px] font-black uppercase text-text-primary">
                Set {goal.marker}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        animate={isUnlocked || reduceMotion ? "visible" : "hidden"}
        initial={reduceMotion ? false : "hidden"}
        variants={{
          hidden: {
            opacity: 0,
            x: 136,
            clipPath: "inset(0 0 0 100%)",
            filter: "blur(4px)",
          },
          visible: {
            opacity: 1,
            x: 0,
            clipPath: "inset(0 0 0 0%)",
            filter: "blur(0px)",
            transition: {
              duration: 1.05,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
      >
        <div className={goal.className}>
          <GoalCard
            description={goal.description}
            icon={goal.icon}
            marker={goal.marker}
            title={goal.title}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function GoalCards() {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatedSection className="relative overflow-hidden bg-background py-20 lg:py-32">
      <p
        aria-hidden="true"
        className="absolute -left-6 top-12 font-display text-[clamp(7rem,19vw,17rem)] font-black leading-none text-[#1c2b2c]/[0.045]"
      >
        WHY
      </p>
      <Container className="relative grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs font-black uppercase text-accent">Built for real life</p>
          <h2 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,5.4vw,5.6rem)] font-black leading-[0.94] text-balance">
            Less guessing. More doing.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-text-secondary">
            Wherever you are starting from, your programme should feel clear,
            personal, and possible to keep doing.
          </p>
          <div className="mt-10 hidden h-28 w-px bg-border lg:block">
            <div className="h-10 w-px animate-[rail-run_3.5s_ease-in-out_infinite] bg-accent" />
          </div>
        </div>

        <div className="goal-stack grid gap-7">
          {goals.map((goal) => (
            <GoalUnlock goal={goal} key={goal.title} reduceMotion={reduceMotion} />
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
