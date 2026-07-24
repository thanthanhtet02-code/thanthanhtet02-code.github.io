"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ServiceCard } from "@/components/ui/ServiceCard";
import type { Service } from "@/types";

const AUTO_ADVANCE_MS = 6500;

export function ServiceRail({ services }: { services: Service[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const moveTo = useCallback(
    (index: number) => {
      const nextIndex = (index + services.length) % services.length;
      const track = trackRef.current;
      const slide = track?.children[nextIndex] as HTMLElement | undefined;

      if (!track || !slide) {
        return;
      }

      track.scrollTo({
        left: slide.offsetLeft - track.offsetLeft,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      setActiveIndex(nextIndex);
    },
    [reduceMotion, services.length],
  );

  useEffect(() => {
    if (paused || reduceMotion) {
      return;
    }

    const timer = window.setInterval(
      () => moveTo(activeIndex + 1),
      AUTO_ADVANCE_MS,
    );

    return () => window.clearInterval(timer);
  }, [activeIndex, moveTo, paused, reduceMotion]);

  function syncActiveSlide() {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const track = trackRef.current;

      if (!track) {
        return;
      }

      const center = track.scrollLeft + track.clientWidth / 2;
      const slides = Array.from(track.children) as HTMLElement[];
      let nearest = 0;
      let distance = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const nextDistance = Math.abs(center - slideCenter);

        if (nextDistance < distance) {
          nearest = index;
          distance = nextDistance;
        }
      });

      setActiveIndex(nearest);
    });
  }

  return (
    <div
      className="service-rail"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mb-6 flex items-end justify-between gap-5">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-center justify-between gap-4 text-[10px] font-black uppercase text-text-secondary">
            <span>
              Showing 0{activeIndex + 1} / 0{services.length}
            </span>
            <span className="hidden sm:block">{services[activeIndex].name}</span>
          </div>
          <div className="h-1 overflow-hidden bg-[#1c2b2c]/15">
            <motion.div
              animate={{ width: `${((activeIndex + 1) / services.length) * 100}%` }}
              className="h-full bg-primary"
              initial={false}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
            />
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            aria-label="Previous service"
            className="grid size-12 place-items-center border border-[#1c2b2c] bg-surface transition hover:bg-[#1c2b2c] hover:text-white"
            onClick={() => moveTo(activeIndex - 1)}
            type="button"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            aria-label="Next service"
            className="grid size-12 place-items-center border border-[#1c2b2c] bg-primary text-white transition hover:bg-[#1c2b2c]"
            onClick={() => moveTo(activeIndex + 1)}
            type="button"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <div
        aria-label="Coaching services"
        className="service-rail-track -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => setPaused(false)}
        onScroll={syncActiveSlide}
        ref={trackRef}
        role="region"
        tabIndex={0}
      >
        {services.map((service, index) => (
          <div
            className="w-[86vw] max-w-[540px] shrink-0 snap-start sm:w-[62vw] lg:w-[42%]"
            key={service.id}
          >
            <ServiceCard
              highlight={index === activeIndex}
              index={index + 1}
              service={service}
            />
          </div>
        ))}
      </div>

      <div className="grid border-y border-[#1c2b2c] sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <button
            aria-current={index === activeIndex ? "true" : undefined}
            className={
              index === activeIndex
                ? "group flex min-h-16 items-center gap-3 border-b border-[#1c2b2c] bg-[#1c2b2c] px-4 text-left text-white transition sm:border-r"
                : "group flex min-h-16 items-center gap-3 border-b border-[#1c2b2c] px-4 text-left transition hover:bg-primary hover:text-white sm:border-r"
            }
            key={service.id}
            onClick={() => moveTo(index)}
            type="button"
          >
            <span className="font-display text-sm font-black text-primary">
              0{index + 1}
            </span>
            <span className="text-xs font-black uppercase">{service.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
