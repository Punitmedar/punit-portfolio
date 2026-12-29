"use client"

import { motion } from "motion/react"
import { useReducedMotionPreference } from "@/lib/use-reduced-motion"

export function ScribbleUnderline({ className }: { className?: string }) {
  const reduce = useReducedMotionPreference()

  return (
    <svg
      viewBox="0 0 240 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        data-scribble=""
        d="M3 10C40 5 80 4.5 120 7c38 2.4 78 3 117-3"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        animate={reduce ? { pathLength: 1 } : undefined}
        whileInView={reduce ? undefined : { pathLength: 1 }}
        viewport={reduce ? undefined : { once: true, margin: "0px 0px -10% 0px" }}
        transition={reduce ? { duration: 0 } : { duration: 0.9, ease: "easeOut", delay: 0.25 }}
      />
      <motion.path
        data-scribble=""
        d="M28 13.5c46-2.3 96-1.4 140 .8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.5"
        initial={reduce ? false : { pathLength: 0 }}
        animate={reduce ? { pathLength: 1 } : undefined}
        whileInView={reduce ? undefined : { pathLength: 1 }}
        viewport={reduce ? undefined : { once: true, margin: "0px 0px -10% 0px" }}
        transition={reduce ? { duration: 0 } : { duration: 0.9, ease: "easeOut", delay: 0.45 }}
      />
    </svg>
  )
}

export function HandArrow({
  direction = "right",
  className,
}: {
  direction?: "right" | "down" | "left"
  className?: string
}) {
  const rotation = direction === "down" ? 68 : direction === "left" ? 180 : 0

  return (
    <svg
      viewBox="0 0 140 72"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path
        d="M8 48C32 25 68 17 113 29"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M99 15c5 5 10 10 14 14-6 2-12 4-17 7"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
