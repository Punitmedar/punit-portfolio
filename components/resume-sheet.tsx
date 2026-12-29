import Image from "next/image"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { content } from "@/content"
import { BrandIcon } from "@/components/brand-icon"

const panel =
  "resume-panel rounded-3xl border border-[color:var(--rs-line)] bg-[color:var(--rs-surface)] p-6 sm:p-7"
const text = "text-[color:var(--rs-text)]"
const muted = "text-[color:var(--rs-muted)]"
const faint = "text-[color:var(--rs-faint)]"
const accent = "text-[color:var(--rs-accent-strong)]"

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <h2
      className={`flex items-baseline gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] ${accent}`}
    >
      <span className={faint}>{index}</span>
      <span>{title}</span>
      <span aria-hidden="true" className="h-px flex-1 self-center bg-[color:var(--rs-line)]" />
    </h2>
  )
}

export function ResumeSheet() {
  const { resume } = content
  const profiles = content.socials.filter((social) => social.icon !== "mail")

  return (
    <section
      aria-label="Résumé"
      className="resume-sheet relative mx-auto w-full max-w-5xl px-5 pb-20 pt-10 sm:px-8 md:pt-14"
    >
      <div
        aria-hidden="true"
        className="resume-no-print pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.12),rgba(245,176,20,0))] blur-2xl"
      />

      <div className="resume-layout relative grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-10">
        <aside className="resume-rail flex flex-col gap-6">
          {content.photo ? (
            <div className="resume-photo relative mx-auto w-44 shrink-0 sm:w-48 lg:mx-0 lg:w-full lg:max-w-[264px]">
              <div
                aria-hidden="true"
                className="resume-no-print pointer-events-none absolute -inset-6 rounded-[56px] bg-[radial-gradient(closest-side,rgba(245,176,20,0.28),rgba(245,176,20,0))] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[28px] border-[3px] border-amber bg-amber p-1.5 shadow-[0_24px_70px_-30px_rgba(245,176,20,0.7)]">
                <div className="relative aspect-square overflow-hidden rounded-[19px] bg-ink">
                  <Image
                    src={content.photo}
                    alt={`Portrait of ${content.name.first} ${content.name.last}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 264px, 192px"
                    className="object-cover"
                  />
                </div>
              </div>
              <span className="resume-no-print absolute -bottom-3 left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-lg border-2 border-black bg-amber px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black shadow-[4px_4px_0_rgba(0,0,0,0.9)]">
                Open to internships
              </span>
            </div>
          ) : null}

          <div className="min-w-0 text-center lg:text-left">
            <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${faint}`}>
              Résumé · updated {resume.updated}
            </p>
            <p
              className={`resume-name mt-3 text-[clamp(2.2rem,6vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.04em] ${text}`}
            >
              {content.name.first} <span className="text-[color:var(--rs-accent)]">{content.name.last}</span>
            </p>
            <p className={`mt-3 text-sm leading-relaxed text-pretty ${muted}`}>{resume.headline}</p>

            <ul className={`mt-5 flex flex-col gap-2.5 text-sm ${text}`}>
              <li className="flex items-start justify-center gap-2.5 lg:justify-start">
                <Mail className="mt-0.5 size-4 shrink-0 text-[color:var(--rs-accent)]" aria-hidden="true" />
                <a
                  href={`mailto:${content.email}`}
                  className="break-all underline-offset-4 transition-colors hover:text-[color:var(--rs-accent-strong)] hover:underline"
                >
                  {content.email}
                </a>
              </li>
              <li className="flex items-start justify-center gap-2.5 lg:justify-start">
                <Phone className="mt-0.5 size-4 shrink-0 text-[color:var(--rs-accent)]" aria-hidden="true" />
                <a
                  href={resume.phoneHref}
                  className="underline-offset-4 transition-colors hover:text-[color:var(--rs-accent-strong)] hover:underline"
                >
                  {resume.phone}
                </a>
              </li>
              <li className="flex items-start justify-center gap-2.5 lg:justify-start">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[color:var(--rs-accent)]" aria-hidden="true" />
                <span>{content.location}</span>
              </li>
              {profiles.map((profile) => (
                <li
                  key={profile.label}
                  className="flex items-start justify-center gap-2.5 text-[13px] lg:justify-start"
                >
                  <BrandIcon
                    name={profile.icon}
                    className="mt-0.5 size-4 shrink-0 text-[color:var(--rs-accent)]"
                  />
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all underline-offset-4 transition-colors hover:text-[color:var(--rs-accent-strong)] hover:underline"
                  >
                    {profile.href.replace(/^https?:\/\/(www\.)?/, "")}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${faint}`}>
                Core competencies
              </p>
              <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                {resume.competencies.map((item) => (
                  <li
                    key={item}
                    className={`rounded-full border border-[color:var(--rs-line)] bg-[color:var(--rs-raised)] px-3 py-1 text-xs ${muted}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="resume-stack flex min-w-0 flex-col gap-5">
          <section className={panel} aria-labelledby="resume-profile">
            <SectionHead index="01" title="Profile" />
            <h2 id="resume-profile" className="sr-only">
              Profile
            </h2>
            <p className={`mt-4 text-[15px] leading-relaxed text-pretty sm:text-base ${muted}`}>
              {resume.summary}
            </p>
          </section>

          <section className={panel} aria-labelledby="resume-projects">
            <SectionHead index="02" title="Projects" />
            <h2 id="resume-projects" className="sr-only">
              Projects
            </h2>
            <div className="mt-5 flex flex-col gap-7">
              {resume.projects.map((project, index) => (
                <article
                  key={project.name}
                  className={`resume-entry ${index > 0 ? "border-t border-[color:var(--rs-line)] pt-7" : ""}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className={`text-lg font-bold tracking-[-0.02em] ${text}`}>{project.name}</h3>
                    {project.code ? (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] ${accent} underline-offset-4 transition-opacity hover:underline`}
                      >
                        GitHub
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <p className={`mt-1 text-sm ${muted}`}>{project.subtitle}</p>
                  <p className={`mt-2 font-mono text-[11px] leading-relaxed ${faint}`}>{project.stack}</p>
                  <ul className="mt-3.5 flex flex-col gap-2">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className={`flex gap-3 text-sm leading-relaxed ${muted}`}>
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] size-1.5 shrink-0 rotate-45 bg-[color:var(--rs-accent)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className={panel} aria-labelledby="resume-skills">
            <SectionHead index="03" title="Technical Skills" />
            <h2 id="resume-skills" className="sr-only">
              Technical skills
            </h2>
            <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {resume.skillGroups.map((group) => (
                <div key={group.label}>
                  <dt className={`font-mono text-[10px] uppercase tracking-[0.18em] ${faint}`}>
                    {group.label}
                  </dt>
                  <dd className={`mt-1.5 text-sm leading-relaxed ${muted}`}>
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={panel} aria-labelledby="resume-education">
            <SectionHead index="04" title="Education" />
            <h2 id="resume-education" className="sr-only">
              Education
            </h2>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:gap-10">
              {resume.education.map((entry) => (
                <div key={entry.degree} className="resume-entry flex-1">
                  <p className={`text-[15px] font-bold tracking-[-0.01em] ${text}`}>{entry.degree}</p>
                  <p className={`mt-1 text-sm ${muted}`}>{entry.school}</p>
                  <p className={`mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${accent}`}>
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={panel} aria-labelledby="resume-certifications">
            <SectionHead index="05" title="Certifications & Job Simulations" />
            <h2 id="resume-certifications" className="sr-only">
              Certifications and job simulations
            </h2>
            <ol className="mt-5 flex flex-col gap-4">
              {resume.certifications.map((cert, index) => (
                <li
                  key={cert.title}
                  className={`resume-entry flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${
                    index > 0 ? "border-t border-[color:var(--rs-line)] pt-4" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <p className={`text-[15px] font-semibold leading-snug ${text}`}>
                      {cert.title} <span className={`font-normal ${faint}`}>· {cert.issuer}</span>
                    </p>
                    <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{cert.detail}</p>
                  </div>
                  <span className={`shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] ${accent}`}>
                    {cert.year}
                  </span>
                </li>
              ))}
            </ol>
            <p className={`mt-5 text-sm leading-relaxed ${muted}`}>
              <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${faint}`}>
                Other simulations:{" "}
              </span>
              {resume.otherSimulations}.
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
