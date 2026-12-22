"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className="h-full" initial={reduce ? false : { y: 18 }} animate={{ y: 0 }} transition={{ duration: .5, delay }}>{children}</motion.div>;
}
