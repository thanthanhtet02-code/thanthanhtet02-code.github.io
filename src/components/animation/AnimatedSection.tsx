"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type AnimatedSectionProps = PropsWithChildren<{
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
  id?: string;
}>;

export function AnimatedSection({
  as = "section",
  className,
  delay = 0,
  id,
  children,
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();
  const Component =
    as === "article" ? motion.article : as === "section" ? motion.section : motion.div;

  return (
    <Component
      className={cn(className)}
      id={id}
      initial={reduceMotion ? false : { opacity: 0, y: 44, filter: "blur(8px)" }}
      whileInView={
        reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
