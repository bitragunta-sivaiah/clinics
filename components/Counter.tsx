"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

export default function Counter({
  value,
  suffix = "",
  className = "font-display text-4xl text-primary md:text-5xl",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [isInView, value]);

  const formatted = Number.isInteger(value) ? Math.round(display).toLocaleString("en-IN") : display.toFixed(1);

  return (
    <motion.span ref={ref} className={className}>
      {formatted}
      {suffix}
    </motion.span>
  );
}
