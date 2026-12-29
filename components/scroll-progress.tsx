"use client"

import { motion, useScroll, useSpring } from "motion/react"
import { useReducedMotionPreference } from "@/lib/use-reduced-motion"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduce = useReducedMotionPreference()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.3,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduce ? scrollYProgress : smoothProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-amber via-amber to-bright"
    />
  )
}
