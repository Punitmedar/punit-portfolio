"use client"

import Image from "next/image"
import type { PointerEvent } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { ArrowDown, MapPin } from "lucide-react"
import { content } from "@/content"
import { BrandIcon } from "@/components/brand-icon"
import { Reveal } from "@/components/reveal"
import { TypedText } from "@/components/typed-text"
import { btnAmber, btnDark, iconButton } from "@/components/ui"

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-[540px] w-[min(1000px,150vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.22),rgba(245,176,20,0))] blur-2xl"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-16 pt-12 sm:px-8 md:pt-16">
        <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_auto] lg:gap-y-9">
          <div className="order-1 flex flex-col items-center lg:col-start-1 lg:row-start-1">
            <Reveal>
              <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-amber/25 bg-amber/[0.06] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-bright sm:text-[11px] sm:tracking-[0.2em]">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-amber" />
                {content.badge}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="w-full">
              <h1 className="mt-6 flex flex-wrap items-baseline justify-center gap-x-[0.2em] text-[clamp(3.6rem,11vw,6.4rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-balance">
                <span className="text-white">{content.name.first}</span>
                <span className="text-amber">{content.name.last}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12} className="w-full">
              <p className="mt-6 flex min-h-[1.8rem] justify-center">
                <TypedText
                  text={content.role}
                  className="inline-flex max-w-full items-center justify-center text-center font-mono text-[13px] leading-snug text-white/80 sm:text-[15px]"
                />
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mx-auto w-full max-w-xl">
              <p className="mt-6 text-center text-pretty text-[15px] leading-relaxed text-white/70 sm:text-base">
                {content.intro}
              </p>
            </Reveal>
          </div>

          <div className="order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <Reveal delay={0.14}>
              <HeroCard />
            </Reveal>
          </div>

          <div className="order-3 flex flex-col items-center lg:col-start-1 lg:row-start-2">
            <Reveal delay={0.22} className="flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a href={content.hero.primaryCta.href} className={btnAmber}>
                  {content.hero.primaryCta.label}
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a href={content.hero.secondaryCta.href} className={btnDark}>
                  {content.hero.secondaryCta.label}
                </a>
              </div>

              <ul className="mt-7 flex items-center justify-center gap-3">
                {content.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      {...(social.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      aria-label={
                        social.icon === "mail"
                          ? `Email ${content.name.first}`
                          : `${content.name.first} on ${social.label}`
                      }
                      className={iconButton}
                    >
                      <BrandIcon name={social.icon} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroCard() {
  const reduce = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 20,
    mass: 0.4,
  })
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 20,
    mass: 0.4,
  })

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === "touch") return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const card = content.hero.card

  return (
    <div
      className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[420px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-[64px] bg-[radial-gradient(closest-side,rgba(245,176,20,0.3),rgba(245,176,20,0))] blur-2xl"
      />

      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="relative will-change-transform"
      >
        <div className="group relative overflow-hidden rounded-[40px] border border-amber/60 bg-amber p-2.5 shadow-[0_30px_90px_-34px_rgba(245,176,20,0.7),0_0_60px_-20px_rgba(245,176,20,0.45)] transition-shadow duration-300 hover:shadow-[0_34px_110px_-30px_rgba(245,176,20,0.85),0_0_80px_-18px_rgba(255,223,32,0.5)]">
          {content.photo ? (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[31px] bg-ink">
              <Image
                src={content.photo}
                alt={`${content.name.first} ${content.name.last}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 88vw"
                className="object-cover"
              />
              <span className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-ink/80 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-bright backdrop-blur">
                {card.sticker}
              </span>
            </div>
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[31px] bg-amber">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(0,0,0,0.07)_0px,rgba(0,0,0,0.07)_1.5px,transparent_1.5px,transparent_14px)]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -right-12 size-56 rounded-full border-[18px] border-black/[0.06]"
              />

              <div className="relative flex h-full flex-col justify-between p-6 text-black sm:p-7">
                <div className="flex items-center justify-between gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black/65">
                  <span>{card.eyebrow}</span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    Bengaluru
                  </span>
                </div>

                <div>
                  <span
                    aria-hidden="true"
                    className="block select-none text-[clamp(6.5rem,24vw,10.5rem)] font-extrabold leading-[0.8] tracking-[-0.07em]"
                  >
                    {card.monogram}
                  </span>
                  <span className="mt-5 inline-block -rotate-2 rounded-lg border-2 border-black bg-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-bright shadow-[4px_4px_0_rgba(0,0,0,0.9)]">
                    {card.sticker}
                  </span>
                </div>

                <div className="space-y-2 rounded-2xl bg-ink p-4 font-mono text-[10px] leading-relaxed text-white/75 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] sm:text-[11px]">
                  {card.terminal.map((line) => (
                    <div key={line.cmd}>
                      <p>
                        <span className="text-amber">$</span>{" "}
                        <span className="text-white/45">{line.cmd}</span>
                      </p>
                      <p className="truncate text-white/85">{line.out}</p>
                    </div>
                  ))}
                  <p aria-hidden="true" className="flex items-center gap-1.5 pt-0.5 text-amber">
                    <span>$</span>
                    <span className="inline-block h-3.5 w-2 bg-amber/80 motion-safe:animate-pulse" />
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
