import { content } from "@/content"
import { skillIcons } from "@/components/icons"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { containerWide, sectionSpace } from "@/components/ui"

export function Skills() {
  const { skills } = content

  return (
    <section id="skills" aria-labelledby="skills-heading" className={sectionSpace}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-16 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.10),rgba(245,176,20,0))] blur-2xl"
      />

      <div
        className={`${containerWide} relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}
      >
        <div className="order-2 flex flex-col gap-5 lg:order-1">
          {skills.groups.map((group, index) => (
            <Reveal key={group.name} delay={index * 0.08}>
              <div className="rounded-2xl border border-amber/30 bg-card p-5 shadow-[0_0_45px_-22px_rgba(245,176,20,0.5)] transition duration-300 hover:-translate-y-1 hover:border-amber/60 hover:shadow-[0_0_60px_-16px_rgba(245,176,20,0.55)] sm:p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-bright">
                    {group.index}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                    {group.name}
                  </h3>
                </div>

                <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {group.items.map((item) => {
                    const Icon = skillIcons[item.icon]
                    return (
                      <li
                        key={item.name}
                        className="flex min-w-0 items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0e0d0b] px-3 py-2.5 transition-colors duration-200 hover:border-amber/40"
                      >
                        {Icon ? (
                          <Icon className="size-4 shrink-0 text-amber" />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="size-4 shrink-0 rounded-sm bg-amber/40"
                          />
                        )}
                        <span className="text-xs font-medium leading-tight text-white/75 sm:text-[13px]">
                          {item.name}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start lg:text-right">
          <Reveal>
            <SectionLabel index={skills.index} label={skills.label} align="right" />
          </Reveal>

          <Reveal delay={0.06}>
            <SectionHeading id="skills-heading" lines={skills.heading} align="right" className="mt-6" />
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 text-pretty text-base leading-relaxed text-white/75 sm:text-[17px]">
              {skills.text}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-7 inline-block rotate-1 font-hand text-2xl leading-snug text-bright sm:text-[1.7rem]">
              {skills.note}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
