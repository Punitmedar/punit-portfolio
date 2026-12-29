"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"
import {
  BadgeCheck,
  BrainCircuit,
  Briefcase,
  Code2,
  Database,
  Layers,
  type LucideIcon,
} from "lucide-react"
import type { Stat } from "@/content"

const statIcons: Record<string, LucideIcon> = {
  layers: Layers,
  briefcase: Briefcase,
  badge: BadgeCheck,
  code: Code2,
  brain: BrainCircuit,
  database: Database,
}

export function StatCard({ stat }: { stat: Stat }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [display, setDisplay] = useState(stat.value)
  const Icon = statIcons[stat.icon] ?? Layers

  useEffect(() => {
    if (reduce) {
      setDisplay(stat.value)
      return
    }
    if (!inView) return
    const controls = animate(0, stat.value, {
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduce, stat.value])

  return (
    <div
      ref={ref}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-amber/25 bg-card p-5 shadow-[0_0_40px_-18px_rgba(245,176,20,0.45)] transition duration-300 hover:-translate-y-1 hover:border-amber/60 hover:shadow-[0_0_55px_-14px_rgba(245,176,20,0.6)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-16 h-44 w-12 rotate-[34deg] bg-gradient-to-b from-white/10 via-white/[0.04] to-transparent blur-[1px]"
      />

      <span className="flex size-9 items-center justify-center rounded-lg border border-amber/25 bg-amber/10 text-amber">
        <Icon className="size-[18px]" aria-hidden="true" />
      </span>

      <p className="mt-4 flex items-baseline text-4xl font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[2.5rem]">
        <span aria-hidden="true">{display}</span>
        <span aria-hidden="true" className="ml-0.5 text-bright">
          {stat.suffix}
        </span>
        <span className="sr-only">
          {stat.value}
          {stat.suffix}
        </span>
      </p>

      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55 sm:text-[11px]">
        {stat.label}
      </p>
      <span aria-hidden="true" className="mt-3 block h-0.5 w-6 rounded-full bg-bright" />
      <p className="mt-3 text-[13px] leading-relaxed text-white/65 sm:text-sm">{stat.sentence}</p>
    </div>
  )
}
