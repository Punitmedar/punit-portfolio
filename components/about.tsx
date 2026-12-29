import { content } from "@/content"
import { HandArrow } from "@/components/doodles"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { StatCard } from "@/components/stat-card"
import { containerWide, sectionSpace } from "@/components/ui"

export function About() {
  const { about } = content

  return (
    <section id="about" aria-labelledby="about-heading" className={sectionSpace}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-1/3 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.10),rgba(245,176,20,0))] blur-2xl"
      />

      <div className={`${containerWide} relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16`}>
        <div>
          <Reveal>
            <SectionLabel index={about.index} label={about.label} />
          </Reveal>

          <Reveal delay={0.06}>
            <SectionHeading
              id="about-heading"
              lines={about.heading}
              underline
              className="mt-6"
            />
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-white/75 sm:text-[17px]">
              {about.text}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex items-start gap-3">
              <p className="-rotate-1 font-hand text-2xl leading-snug text-bright sm:text-[1.75rem]">
                {about.note}
              </p>
              <HandArrow
                direction="right"
                className="mt-1 hidden h-12 w-16 shrink-0 text-bright/90 md:block"
              />
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06} className="h-full">
              <StatCard stat={stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
