"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Fade + rise into view once. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to `value` when scrolled into view. The server renders the final value, so crawlers never see 0. */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(value);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const [current, setCurrent] = useState(value);

  useEffect(() => motionValue.on("change", setCurrent), [motionValue]);

  useEffect(() => {
    if (reduce) {
      motionValue.set(value);
      return;
    }
    if (!inView) {
      motionValue.set(0);
      return;
    }
    const controls = animate(motionValue, value, { type: "spring", stiffness: 60, damping: 20 });
    return () => controls.stop();
  }, [inView, reduce, value, motionValue]);

  return (
    <span ref={ref} className={cn("tabular", className)}>
      {format(current)}
    </span>
  );
}
