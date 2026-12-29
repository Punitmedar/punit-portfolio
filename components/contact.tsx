"use client"

import { useId, useState, type FormEvent } from "react"
import { FileText, Mail, MapPin, Send } from "lucide-react"
import { content } from "@/content"
import { BrandIcon } from "@/components/brand-icon"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { btnAmber, containerWide, sectionSpace } from "@/components/ui"

const inputClass =
  "h-12 w-full rounded-xl border border-white/10 bg-ink/60 px-4 text-[15px] text-white placeholder:text-white/30 transition-colors focus:border-amber/60"

const labelClass = "mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/60"

export function Contact() {
  const { contact } = content
  const [draft, setDraft] = useState<{ mailto: string; gmail: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    if (!message) return

    const subject = `Portfolio message from ${name || "a visitor"}`
    const body = `${message}\n\n— ${name || "Sent from your portfolio"}${email ? `\n${email}` : ""}`
    const params = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const mailto = `mailto:${content.email}?${params}`
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(content.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraft({ mailto, gmail })
    // Embedded/sandboxed frames block same-window mailto navigation, so open it as a new window.
    window.open(mailto, "_blank", "noopener")
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className={sectionSpace}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 h-[420px] w-[min(980px,130vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.12),rgba(245,176,20,0))] blur-2xl"
      />

      <div className={`${containerWide} relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <div>
          <Reveal>
            <SectionLabel index={contact.index} label={contact.label} />
          </Reveal>

          <Reveal delay={0.06}>
            <SectionHeading id="contact-heading" lines={contact.heading} underline className="mt-6" />
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-white/70 sm:text-[17px]">
              {contact.text}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber/25 bg-amber/[0.06] px-3.5 py-2 text-xs font-medium text-bright/90">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-amber" />
              </span>
              {content.availability}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-amber" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                    Based in
                  </p>
                  <p className="mt-0.5 text-[15px] text-white/80">{content.location}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-[18px] shrink-0 text-amber" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                    Email
                  </p>
                  <a
                    href={`mailto:${content.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block break-all text-[15px] text-white/80 underline decoration-amber/40 underline-offset-4 transition-colors hover:text-bright"
                  >
                    {content.email}
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8">
              <a
                href={content.resumePdfUrl}
                download={content.resumePdfName}
                className={btnAmber}
              >
                <FileText className="size-4" aria-hidden="true" />
                Download r&eacute;sum&eacute;
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {content.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm text-white/70 transition duration-200 hover:-translate-y-0.5 hover:border-amber/50 hover:text-bright"
                  >
                    <BrandIcon name={social.icon} className="size-4" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/[0.08] bg-card p-6 shadow-[0_0_70px_-34px_rgba(245,176,20,0.45)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={nameId} className={labelClass}>
                  Name
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor={emailId} className={labelClass}>
                  Email
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={120}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor={messageId} className={labelClass}>
                Message
              </label>
              <textarea
                id={messageId}
                name="message"
                rows={5}
                required
                maxLength={2000}
                placeholder="Tell me about the role, project or question."
                className={`${inputClass} h-auto resize-y py-3 leading-relaxed`}
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className={btnAmber}>
                Send message
                <Send className="size-4" aria-hidden="true" />
              </button>
              <p className="text-xs leading-relaxed text-white/55 sm:max-w-[15rem] sm:text-right">
                {contact.formNote}
              </p>
            </div>

            {draft ? (
              <div
                role="status"
                className="mt-5 flex flex-col gap-3 rounded-xl border border-amber/25 bg-amber/[0.06] px-4 py-4 text-sm leading-relaxed text-bright/90"
              >
                <p>Your message is ready. Send it with whichever option works for you:</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={draft.mailto}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-amber px-4 text-sm font-bold text-black transition-colors hover:bg-bright"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    Email app
                  </a>
                  <a
                    href={draft.gmail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-amber/50"
                  >
                    Gmail
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-amber/50"
                  >
                    {copied ? "Copied" : "Copy email"}
                  </button>
                </div>
              </div>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
