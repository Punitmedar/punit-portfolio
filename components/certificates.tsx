"use client"

import { useCallback, useRef, useState, type CSSProperties } from "react"
import { ArrowUpRight, BadgeCheck, Check, Copy, X } from "lucide-react"
import { content, type CertificateItem } from "@/content"
import { Modal } from "@/components/modal"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { containerWide, sectionSpace } from "@/components/ui"
import { cn } from "@/lib/utils"

export function Certificates() {
  const { certificates } = content
  const [active, setActive] = useState<CertificateItem | null>(null)
  const closeDialog = useCallback(() => setActive(null), [])

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className={cn(sectionSpace, "overflow-hidden")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[360px] w-[min(900px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.10),rgba(245,176,20,0))] blur-2xl"
      />

      <div className={`${containerWide} relative`}>
        <Reveal>
          <SectionLabel index={certificates.index} label={certificates.label} />
        </Reveal>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.06}>
            <SectionHeading id="certificates-heading" lines={certificates.heading} />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-pretty text-sm leading-relaxed text-white/65 md:pb-2 md:text-right">
              {certificates.intro}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-12 space-y-9 md:mt-14">
        {certificates.groups.map((group, groupIndex) => (
          <div key={group.title}>
            <div className={`${containerWide} mb-4 flex items-center gap-3`}>
              <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-white/50 sm:text-[11px]">
                {group.title}
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-white/[0.07]" />
            </div>

            <div
              className="marquee"
              style={
                {
                  "--marquee-duration": groupIndex === 0 ? "62s" : "42s",
                } as CSSProperties
              }
            >
              <div className="marquee-track" data-direction={groupIndex === 0 ? "left" : "right"}>
                {[0, 1, 2, 3].map((copy) => (
                  <div
                    key={copy}
                    className={cn("flex shrink-0 gap-5 pr-5", copy > 0 && "marquee-dup")}
                    {...(copy > 0 ? { inert: true, "aria-hidden": true } : {})}
                  >
                    {group.items.map((item) => (
                      <CertificateCard
                        key={`${copy}-${item.issuer}-${item.title}`}
                        item={item}
                        layout={group.layout}
                        onOpen={() => setActive(item)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(active)}
        onClose={closeDialog}
        labelledBy="certificate-dialog-title"
        className="sm:max-w-2xl"
      >
        {active ? (
          <>
            <div className="relative -mx-6 -mt-6 aspect-[4/3] overflow-hidden border-b border-amber/20 bg-[#0d0c0a] p-2 sm:-mx-8 sm:-mt-8 sm:p-3">
              <img
                src={active.image}
                alt={active.imageAlt}
                width={1400}
                height={990}
                className="size-full object-contain"
              />
            </div>

            <button
              type="button"
              data-autofocus
              onClick={closeDialog}
              aria-label="Close certificate details"
              className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-white/85 backdrop-blur-sm transition-colors hover:border-amber/60 hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="relative mt-6 flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-amber/30 bg-amber/10 font-mono text-sm font-bold tracking-tight text-bright">
                {active.mark}
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bright/85">
                  {active.issuer}
                </p>
                <p className="mt-1 text-sm text-white/65">
                  {active.via} &middot; {active.year}
                </p>
              </div>
            </div>

            <h3
              id="certificate-dialog-title"
              className="relative mt-6 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[1.75rem]"
            >
              {active.title}
            </h3>

            <p className="relative mt-4 text-[15px] leading-relaxed text-white/70">{active.detail}</p>

            {active.credentialId ? <CredentialId value={active.credentialId} /> : null}

            <p className="relative mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-bright/85">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Completed in {active.year}
            </p>
          </>
        ) : null}
      </Modal>
    </section>
  )
}

function CredentialId({ value }: { value: string }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Iframes without clipboard permission reject the async API; select the ID so it can be copied by hand.
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }

  return (
    <div className="relative mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">Credential ID</p>
        <input
          ref={inputRef}
          readOnly
          value={value}
          aria-label="Credential ID"
          onFocus={(event) => event.currentTarget.select()}
          className="mt-1 w-full cursor-text truncate border-0 bg-transparent p-0 font-mono text-[11px] leading-relaxed text-white/80 outline-none focus:text-bright"
        />
      </div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-amber/50 hover:text-bright"
      >
        {copied ? (
          <Check className="size-3.5" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy"}
        <span aria-live="polite" className="sr-only">
          {copied ? "Credential ID copied to clipboard" : ""}
        </span>
      </button>
    </div>
  )
}

function CertificateCard({
  item,
  layout,
  onOpen,
}: {
  item: CertificateItem
  layout: "cert" | "poster"
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${item.title} — ${item.issuer}, ${item.year}. Show certificate and details`}
      className={cn(
        "group relative flex h-[232px] w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border bg-ink p-5 text-left transition duration-300 hover:-translate-y-1 sm:w-[352px]",
        layout === "cert"
          ? "border-amber/25 hover:border-amber/60 hover:shadow-[0_18px_50px_-18px_rgba(245,176,20,0.55)]"
          : "border-white/[0.08] hover:border-amber/50 hover:shadow-[0_18px_50px_-18px_rgba(245,176,20,0.5)]",
      )}
    >
      <img
        src={item.image}
        alt=""
        width={1400}
        height={990}
        decoding="async"
        draggable={false}
        className="pointer-events-none absolute inset-0 size-full bg-white object-cover object-top transition duration-500 group-hover:scale-[1.05]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,7,5,0.98)_0%,rgba(8,7,5,0.95)_30%,rgba(8,7,5,0.62)_52%,rgba(8,7,5,0.1)_78%,rgba(8,7,5,0)_100%)]"
      />

      <span className="relative flex items-center justify-between gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-amber/35 bg-ink/70 font-mono text-[9px] font-bold tracking-tight text-bright backdrop-blur-sm">
          {item.mark}
        </span>
        <span className="min-w-0 truncate rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
          {item.issuer} &middot; {item.year}
        </span>
      </span>

      <span className="relative block">
        <span className="flex items-end justify-between gap-3">
          <span className="block text-[17px] font-bold leading-snug tracking-[-0.02em] text-white">
            {item.shortTitle ?? item.title}
          </span>
          <ArrowUpRight
            className="mb-0.5 size-4 shrink-0 text-white/50 transition-colors group-hover:text-bright"
            aria-hidden="true"
          />
        </span>
        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-bright/80">
          {item.via}
        </span>
      </span>
    </button>
  )
}
