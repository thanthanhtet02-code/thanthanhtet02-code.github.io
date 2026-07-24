"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  CalendarCheck,
  Crosshair,
} from "lucide-react";
import { useRef } from "react";
import { RevealText } from "@/components/animation/RevealText";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function Hero() {
  const stageRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduceMotion ? 1 : 1.08],
  );

  return (
    <section
      className="hero-stage scan-surface relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#172a2f] text-white"
      ref={stageRef}
    >
      <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
        <Image
          alt="Personal trainer coaching a client through a controlled strength exercise."
          className="object-cover object-[58%_center] saturate-[0.7] contrast-110 sm:object-center"
          fill
          priority
          sizes="100vw"
          src="/images/training-action-v2.webp"
          unoptimized
        />
      </motion.div>
      <div className="absolute inset-0 bg-[#142426]/52" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[62%] bg-[#142426]/22 [clip-path:polygon(0_0,78%_0,100%_100%,0_100%)]"
      />
      <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />

      <p
        aria-hidden="true"
        className="hero-ghost absolute inset-x-0 top-[12%] overflow-hidden whitespace-nowrap font-display text-[clamp(7rem,22vw,22rem)] font-black leading-none"
      >
        MOVE
      </p>

      <Container className="relative flex min-h-[calc(100svh-76px)] flex-col justify-end pb-16 pt-24 sm:pb-20 lg:justify-center lg:pb-16">
        <motion.div className="relative z-10 max-w-[960px]" style={{ y: copyY }}>
          <motion.p
            animate={reduceMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
            className="mb-5 inline-flex items-center gap-2 border-l-4 border-primary pl-3 text-xs font-black uppercase text-white"
            initial={{ opacity: 0, y: 16 }}
            transition={{
              opacity: { duration: 2.4, repeat: Infinity },
              y: { duration: 0.6 },
            }}
          >
            <Crosshair aria-hidden="true" className="size-4 text-primary" />
            One-to-one coaching in {siteConfig.location}
          </motion.p>
          <h1 className="font-display text-[clamp(3.15rem,8.3vw,8.8rem)] font-black leading-[0.82] text-balance">
            <RevealText text="Train strong." />
            <span className="block text-white">
              <RevealText text="Live fully." />
            </span>
          </h1>
          <div className="mt-7 flex max-w-4xl flex-col gap-7 border-l-2 border-primary pl-5 sm:pl-7 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-lg text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Personalised coaching that turns confusion into a clear, sustainable
              way to get stronger.
            </p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button
                className="!border-primary !bg-primary !text-white hover:!border-white hover:!bg-white hover:!text-[#1c2b2c]"
                href="/book"
              >
                <CalendarCheck aria-hidden="true" className="size-4" />
                Start your plan
              </Button>
              <Button
                className="border-white/40 bg-white/10 text-white backdrop-blur hover:border-white hover:bg-white/20"
                href="/coaching"
                variant="secondary"
              >
                Explore coaching
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.aside
          animate={
            reduceMotion
              ? { opacity: 1, x: 0 }
              : {
                  opacity: 1,
                  x: [0, 9, 0],
                }
          }
          className="float-panel absolute right-[7%] top-[18%] hidden w-52 border border-white/30 bg-white/95 p-5 text-[#1c2b2c] shadow-[10px_10px_0_#3d7468] backdrop-blur lg:block"
          initial={{ opacity: 0, x: 30 }}
          transition={{
            opacity: { duration: 0.7, delay: 0.7 },
            x: {
              duration: 5.5,
              delay: 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <p className="text-[10px] font-black uppercase text-primary">Your pace</p>
          <p className="mt-2 font-display text-2xl font-black leading-tight">
            Built to adapt.
          </p>
          <ArrowDownRight
            aria-hidden="true"
            className="ml-auto mt-4 size-6 text-accent"
          />
        </motion.aside>

        <motion.aside
          animate={
            reduceMotion
              ? { opacity: 1, x: 0 }
              : { opacity: 1, x: [0, -10, 0] }
          }
          className="float-panel absolute bottom-[12%] right-[15%] hidden w-64 border border-white/20 bg-[#1c2b2c] p-5 text-white shadow-[8px_8px_0_#3d7468] lg:block"
          initial={{ opacity: 0, x: 30 }}
          transition={{
            opacity: { duration: 0.7, delay: 0.9 },
            x: { duration: 6.2, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <div className="flex items-center justify-between text-[10px] font-black uppercase">
            <span>Assess</span>
            <span>Plan</span>
            <span>Progress</span>
          </div>
          <div className="mt-3 h-1 overflow-hidden bg-white/30">
            <motion.div
              animate={reduceMotion ? undefined : { x: ["-100%", "300%"] }}
              className="h-full w-1/3 bg-primary"
              transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
            />
          </div>
        </motion.aside>

        <div className="absolute bottom-6 right-5 hidden items-center gap-3 text-xs font-bold uppercase text-white/70 sm:flex lg:right-12">
          <span>Scroll to move</span>
          <ArrowDownRight aria-hidden="true" className="size-4" />
        </div>
      </Container>
    </section>
  );
}
