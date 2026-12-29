"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"
import { useReducedMotionPreference } from "@/lib/use-reduced-motion"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "li"
}

export function Reveal({ children, className, delay = 0, y = 30, as = "div" }: RevealProps) {
  const reduce = useReducedMotionPreference()
  const MotionTag = as === "li" ? motion.li : motion.div

  return (
    <MotionTag
      data-reveal=""
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(10px)" }}
      animate={reduce ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={reduce ? undefined : { once: true, margin: "0px 0px -12% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
