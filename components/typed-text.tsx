"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"

export function TypedText({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)
  // null means "show the full line": that is the server-rendered state and the fallback when JS is unavailable.
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    if (reduce) return
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      setStarted(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduce])

  useEffect(() => {
    if (!started || reduce) return
    setCount(0)
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setCount(index)
      if (index >= text.length) window.clearInterval(timer)
    }, 30)
    return () => window.clearInterval(timer)
  }, [started, reduce, text])

  const shown = count === null ? text : text.slice(0, count)

  return (
    <span ref={ref} className={className}>
      <span
        aria-hidden="true"
        className="mr-2 inline-block h-[1.05em] w-[3px] shrink-0 self-center rounded-full bg-amber motion-safe:animate-pulse"
      />
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
}
