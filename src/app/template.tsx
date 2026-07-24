"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return children;
  }

  return (
    <>
      <motion.div
        animate={{ scaleX: 0 }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] origin-right bg-primary"
        initial={{ scaleX: 1 }}
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        animate={{ opacity: 1 }}
        initial={{ opacity: 0.7 }}
        transition={{ delay: 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
