"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll } from "motion/react"
import { content } from "@/content"
import { HandArrow } from "@/components/doodles"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { containerWide, sectionSpace } from "@/components/ui"
import { cn } from "@/lib/utils"

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

type RoadMetrics = { d: string; total: number; reach: number[] }

const steps = content.journey.steps

const ROAD_LAYERS = [
  { stroke: "#F5B014", width: 60, opacity: 0.3, className: "blur-[10px]" },
  { stroke: "#F5B014", width: 44, opacity: 1, className: undefined },
  { stroke: "#0A0907", width: 36, opacity: 1, className: undefined },
  { stroke: "url(#journey-road-stripes)", width: 34, opacity: 1, className: undefined },
]

export function Journey() {
  const { journey } = content
  const reduce = useReducedMotion() ?? false
  const containerRef = useRef<HTMLDivElement>(null)
  const probeRef = useRef<SVGPathElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const [metrics, setMetrics] = useState<RoadMetrics | null>(null)
  const [activeStep, setActiveStep] = useState(-1)
  const dashOffset = useMotionValue(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.7"],
  })

  const measure = useCallback(() => {
    const container = containerRef.current
    const probe = probeRef.current
    if (!container || !probe) return

    const width = container.clientWidth
    const height = container.clientHeight
    if (width < 10 || height < 10) return

    const box = container.getBoundingClientRect()
    const centers = steps.map((_, index) => {
      const card = cardRefs.current[index]
      if (!card) return 0
      const rect = card.getBoundingClientRect()
      return rect.top - box.top + rect.height / 2
    })

    const isDesktop = window.matchMedia("(min-width: 768px)").matches
    const anchors: Array<{ x: number; y: number }> = []
    let d = ""

    if (!isDesktop) {
      const x = 26
      d = `M ${x} 0 L ${x} ${height}`
      centers.forEach((y) => anchors.push({ x, y }))
    } else {
      const centerX = width / 2
      const bend = Math.min(112, Math.max(64, width * 0.085))
      centers.forEach((y, index) => {
        anchors.push({ x: centerX + (index % 2 === 0 ? -bend : bend), y })
      })

      let previous = { x: centerX, y: 0 }
      d = `M ${centerX} 0`
      anchors.forEach((anchor) => {
        const midY = (previous.y + anchor.y) / 2
        d += ` C ${previous.x} ${midY}, ${anchor.x} ${midY}, ${anchor.x} ${anchor.y}`
        previous = anchor
      })
      const tailMidY = (previous.y + height) / 2
      d += ` C ${previous.x} ${tailMidY}, ${centerX} ${tailMidY}, ${centerX} ${height}`
    }

    probe.setAttribute("d", d)
    const total = probe.getTotalLength()
    if (!Number.isFinite(total) || total <= 0) return

    // The path only moves downward, so each card is reached at the first length
    // where the road's y coordinate passes the centre of that card.
    const reach = anchors.map((anchor) => {
      let low = 0
      let high = total
      for (let attempt = 0; attempt < 22; attempt += 1) {
        const mid = (low + high) / 2
        if (probe.getPointAtLength(mid).y >= anchor.y) high = mid
        else low = mid
      }
      return high
    })

    setMetrics({ d, total, reach })
  }, [])

  useIsomorphicLayoutEffect(() => {
    measure()
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver(() => measure())
    observer.observe(container)
    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    const media = window.matchMedia("(min-width: 768px)")
    const handleChange = () => measure()
    media.addEventListener("change", handleChange)
    window.addEventListener("resize", handleChange)

    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure()
      })
    }

    return () => {
      cancelled = true
      observer.disconnect()
      media.removeEventListener("change", handleChange)
      window.removeEventListener("resize", handleChange)
    }
  }, [measure])

  useIsomorphicLayoutEffect(() => {
    if (!metrics) return

    if (reduce) {
      dashOffset.set(0)
      setActiveStep(steps.length - 1)
      return
    }

    const apply = (progress: number) => {
      const clamped = Math.min(1, Math.max(0, progress))
      dashOffset.set(metrics.total * (1 - clamped))
      const drawn = metrics.total * clamped
      let reached = -1
      metrics.reach.forEach((length, index) => {
        if (drawn >= length - 2) reached = index
      })
      setActiveStep(reached)
    }

    apply(scrollYProgress.get())
    return scrollYProgress.on("change", apply)
  }, [metrics, reduce, scrollYProgress, dashOffset])

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className={cn(sectionSpace, "overflow-hidden")}
    >
      <div className={`${containerWide} relative`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index={journey.index} label={journey.label} />
            </Reveal>
            <Reveal delay={0.06}>
              <SectionHeading id="journey-heading" lines={journey.heading} className="mt-6" />
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="max-w-xs text-sm leading-relaxed text-white/65 md:text-right">
                {journey.intro}
              </p>
              <div className="flex items-start gap-2">
                <p className="-rotate-2 font-hand text-2xl leading-snug text-bright sm:text-[1.7rem]">
                  {journey.note}
                </p>
                <HandArrow
                  direction="down"
                  className="mt-1 hidden h-12 w-10 shrink-0 text-bright/85 sm:block"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <div ref={containerRef} className="relative mt-14 md:mt-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[3%] top-[6%] hidden h-40 w-60 -rotate-6 rounded-2xl border border-white/[0.06] bg-card opacity-60 blur-[2px] md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[4%] top-[46%] hidden h-40 w-60 rotate-[5deg] rounded-2xl border border-white/[0.06] bg-card opacity-50 blur-[2px] md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[5%] left-[6%] hidden h-36 w-56 rotate-3 rounded-2xl border border-white/[0.06] bg-card opacity-45 blur-[3px] lg:block"
          />

          <svg
            aria-hidden="true"
            fill="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            <defs>
              <pattern
                id="journey-road-stripes"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="16" height="16" fill="#0A0907" />
                <rect width="7.5" height="16" fill="#FFDF20" />
              </pattern>
            </defs>

            <path ref={probeRef} className="invisible" />

            {metrics
              ? ROAD_LAYERS.map((layer, index) => (
                  <motion.path
                    key={index}
                    d={metrics.d}
                    stroke={layer.stroke}
                    strokeWidth={layer.width}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={layer.opacity}
                    className={layer.className}
                    style={{ strokeDasharray: metrics.total, strokeDashoffset: dashOffset }}
                  />
                ))
              : null}
          </svg>

          <ol className="relative z-10 flex flex-col gap-12 md:gap-24">
            {steps.map((step, index) => {
              const lit = metrics === null || activeStep >= index

              return (
                <li
                  key={step.title}
                  className={cn(
                    "relative flex pl-16 md:pl-0",
                    index % 2 === 0 ? "md:justify-start" : "md:justify-end",
                  )}
                >
                  <article
                    ref={(element) => {
                      cardRefs.current[index] = element
                    }}
                    className={cn(
                      "relative w-full rounded-2xl border p-5 transition-[border-color,background-color,box-shadow] duration-500 sm:p-7 md:w-[43%]",
                      lit
                        ? "border-bright/70 bg-raised shadow-[0_0_60px_-18px_rgba(255,223,32,0.55)]"
                        : "border-white/[0.08] bg-card",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "font-mono text-5xl font-extrabold leading-none tracking-[-0.06em] transition-colors duration-500 sm:text-6xl",
                          lit ? "text-bright" : "text-bright/30",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "mt-1 shrink-0 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-500 sm:px-3 sm:text-[10px] sm:tracking-[0.2em]",
                          lit
                            ? "border-amber/30 bg-amber/10 text-bright"
                            : "border-white/10 bg-ink/60 text-white/40",
                        )}
                      >
                        Step {index + 1} / {steps.length}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "mt-4 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 sm:text-[11px]",
                        lit ? "text-amber" : "text-amber/45",
                      )}
                    >
                      {step.tag}
                    </p>
                    <h3
                      className={cn(
                        "mt-2 text-[1.45rem] font-extrabold leading-tight tracking-[-0.03em] transition-colors duration-500 sm:text-[1.7rem]",
                        lit ? "text-white" : "text-white/55",
                      )}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed transition-colors duration-500 sm:text-[15px]",
                        lit ? "text-white/70" : "text-white/40",
                      )}
                    >
                      {step.text}
                    </p>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
