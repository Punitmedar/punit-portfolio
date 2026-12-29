import Image from "next/image"
import { ArrowUpRight, Check } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { content } from "@/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { btnAmber, btnAmberSm, btnDark, btnDarkSm, containerWide, sectionSpace } from "@/components/ui"

const externalLink = { target: "_blank", rel: "noopener noreferrer" } as const

export function Projects() {
  const { projects } = content
  const featured = projects.featured

  return (
    <section id="projects" aria-labelledby="projects-heading" className={sectionSpace}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12%] top-24 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.10),rgba(245,176,20,0))] blur-2xl"
      />

      <div className={`${containerWide} relative`}>
        <Reveal>
          <SectionLabel index={projects.index} label={projects.label} />
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <Reveal delay={0.06}>
            <SectionHeading id="projects-heading" lines={projects.heading} underline />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-pretty text-sm leading-relaxed text-white/65 md:pb-2 md:text-right">
              {projects.intro}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="mt-12">
          <article className="relative overflow-hidden rounded-3xl border border-bright/60 bg-card shadow-[0_0_80px_-34px_rgba(255,223,32,0.6)]">
            <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
              <div className="flex flex-col p-6 sm:p-9 lg:p-10">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-bright">
                    <span aria-hidden="true" className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-bright opacity-70" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-bright" />
                    </span>
                    {featured.status}
                  </span>
                </div>

                <h3 className="mt-5 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
                  {featured.name}
                </h3>
                <p className="-rotate-1 font-hand text-2xl leading-snug text-bright sm:text-[1.8rem]">
                  {featured.tagline}
                </p>

                <p className="mt-4 text-pretty text-[15px] leading-relaxed text-white/70">
                  {featured.description}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {featured.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-ink/50 px-3 py-2.5 text-sm text-white/80"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-bright" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-[11px] leading-loose text-white/55">
                  {featured.tech.map((tech) => (
                    <span
                      key={tech}
                      className="mr-1.5 inline-block rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {featured.live ? (
                    <a href={featured.live} className={btnAmber} {...externalLink}>
                      Visit
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  {featured.code ? (
                    <a
                      href={featured.code}
                      className={featured.live ? btnDark : btnAmber}
                      {...externalLink}
                    >
                      <FaGithub className="size-4" aria-hidden="true" />
                      View code
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="relative flex items-center justify-center border-t border-white/[0.07] bg-ink/50 sm:p-6 lg:border-l lg:border-t-0 lg:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgba(245,176,20,0.14),rgba(245,176,20,0))]"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)] sm:rounded-2xl sm:border sm:border-white/10">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects.others.map((project, index) => (
            <Reveal key={project.name} delay={0.08 + index * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-card transition duration-300 hover:-translate-y-1 hover:border-amber/50 hover:shadow-[0_24px_60px_-24px_rgba(245,176,20,0.45)]">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.07] bg-ink/70">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-pretty text-[15px] leading-relaxed text-white/65">
                    {project.description}
                  </p>

                  <p className="mt-4 font-mono text-[11px] leading-loose text-white/55">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="mr-1.5 inline-block rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {project.live ? (
                      <a href={project.live} className={btnAmberSm} {...externalLink}>
                        Live
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.code ? (
                      <a
                        href={project.code}
                        className={project.live ? btnDarkSm : btnAmberSm}
                        aria-label={`${project.name} source code on GitHub`}
                        {...externalLink}
                      >
                        <FaGithub className="size-3.5" aria-hidden="true" />
                        Code
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
