"use client"

import { useCallback, useRef, useState, type ComponentType } from "react"
import {
  BadgeCheck,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Eye,
  Info,
  X,
} from "lucide-react"
import { FaAws, FaMicrosoft } from "react-icons/fa"
import {
  SiAnthropic,
  SiCisco,
  SiGooglecloud,
  SiMastercard,
  SiMongodb,
  SiTata,
  SiUdemy,
} from "react-icons/si"
import { content, type CertificateGroup, type CertificateItem } from "@/content"
import { Modal } from "@/components/modal"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SectionLabel } from "@/components/section-label"
import { btnAmberSm, btnDarkSm, containerWide, sectionSpace } from "@/components/ui"
import { cn } from "@/lib/utils"

type ProviderIconComponent = ComponentType<{ className?: string }>

const providerIcons: Record<string, ProviderIconComponent> = {
  udemy: SiUdemy,
  anthropic: SiAnthropic,
  mongodb: SiMongodb,
  microsoft: FaMicrosoft,
  google: SiGooglecloud,
  cisco: SiCisco,
  aws: FaAws,
  tata: SiTata,
  mastercard: SiMastercard,
}

function ProviderBadge({
  item,
  size = "sm",
}: {
  item: CertificateItem
  size?: "sm" | "lg"
}) {
  const Icon = item.providerIcon ? providerIcons[item.providerIcon] : undefined
  const boxClass = size === "lg" ? "size-12 rounded-xl" : "size-9 rounded-lg"
  const iconClass = size === "lg" ? "size-5" : "size-4"
  const textClass = size === "lg" ? "text-xs" : "text-[9px]"

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center border border-amber/25 bg-raised font-mono font-bold tracking-tight text-bright",
        boxClass,
      )}
    >
      {Icon ? <Icon className={iconClass} /> : <span className={textClass}>{item.mark}</span>}
    </span>
  )
}

export function Certificates() {
  const { certificates } = content
  const [active, setActive] = useState<CertificateItem | null>(null)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const closeDialog = useCallback(() => setActive(null), [])

  const toggleGroup = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const certGroup = certificates.groups[0]
  const simGroup = certificates.groups[1]

  return (
    <>
      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className={cn(sectionSpace, "pb-16 md:pb-20")}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 h-[360px] w-[min(900px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,176,20,0.09),rgba(245,176,20,0))] blur-2xl"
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
              <p className="max-w-md text-pretty text-sm leading-relaxed text-white/65 md:pb-2 md:text-right">
                {certificates.intro}
              </p>
            </Reveal>
          </div>

          {certGroup ? (
            <div className="mt-12 md:mt-14">
              <CredentialGroupBlock
                group={certGroup}
                expanded={Boolean(expanded[certGroup.id])}
                onToggle={() => toggleGroup(certGroup.id)}
                onOpen={setActive}
              />
            </div>
          ) : null}
        </div>
      </section>

      {simGroup ? (
        <section
          id="simulations"
          aria-labelledby="simulations-heading"
          className="relative scroll-mt-24 border-t border-white/[0.06] py-16 md:py-24"
        >
          <div className={`${containerWide} relative`}>
            <CredentialGroupBlock
              group={simGroup}
              headingId="simulations-heading"
              asMajorSection
              expanded={Boolean(expanded[simGroup.id])}
              onToggle={() => toggleGroup(simGroup.id)}
              onOpen={setActive}
            />
          </div>
        </section>
      ) : null}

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
              className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-white/85 backdrop-blur-sm transition-colors hover:border-amber/60 hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <ProviderBadge item={active} size="lg" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bright/90">
                    {active.issuer}
                  </p>
                  <p className="mt-0.5 text-sm text-white/65">
                    {active.via} &middot; {active.year}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                {active.focus}
              </span>
            </div>

            <h3
              id="certificate-dialog-title"
              className="relative mt-5 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[1.65rem]"
            >
              {active.title}
            </h3>

            <p className="relative mt-3 text-[15px] leading-relaxed text-white/70">{active.detail}</p>

            {active.credentialId ? <CredentialId value={active.credentialId} /> : null}

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bright/85">
                <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
                Completed {active.year}
              </p>

              {active.credentialUrl ? (
                <a
                  href={active.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnAmberSm}
                >
                  Verify credential
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </>
        ) : null}
      </Modal>
    </>
  )
}

function CredentialGroupBlock({
  group,
  headingId,
  asMajorSection = false,
  expanded,
  onToggle,
  onOpen,
}: {
  group: CertificateGroup
  headingId?: string
  asMajorSection?: boolean
  expanded: boolean
  onToggle: () => void
  onOpen: (item: CertificateItem) => void
}) {
  const primaryItems = group.items.filter((item) => item.tier === "primary")
  const secondaryItems = group.items.filter((item) => item.tier === "secondary")
  const panelId = `more-${group.id}`
  const shownCount = expanded ? group.items.length : primaryItems.length

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {asMajorSection ? (
            <h2
              id={headingId}
              className="text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white"
            >
              {group.title}
            </h2>
          ) : (
            <div className="flex items-center gap-3">
              <h3
                id={headingId}
                className="text-xl font-bold tracking-[-0.025em] text-white sm:text-2xl"
              >
                {group.title}
              </h3>
            </div>
          )}
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65">{group.subtitle}</p>
        </div>

        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
          Showing {shownCount} of {group.items.length}
        </p>
      </div>

      {group.disclaimer ? (
        <p className="mt-4 inline-flex max-w-3xl items-start gap-2.5 rounded-xl border border-amber/20 bg-amber/[0.05] px-4 py-2.5 text-xs leading-relaxed text-white/75">
          <Info className="mt-0.5 size-3.5 shrink-0 text-amber" aria-hidden="true" />
          <span>{group.disclaimer}</span>
        </p>
      ) : null}

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {primaryItems.map((item) => (
          <CredentialCard
            key={`${item.issuer}-${item.title}`}
            item={item}
            headingLevel={asMajorSection ? "h3" : "h4"}
            onOpen={() => onOpen(item)}
          />
        ))}
      </div>

      {secondaryItems.length > 0 ? (
        <div className="mt-6">
          <div
            id={panelId}
            hidden={!expanded}
            className={
              expanded
                ? "mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                : "hidden"
            }
          >
            {secondaryItems.map((item) => (
              <CredentialCard
                key={`${item.issuer}-${item.title}`}
                item={item}
                headingLevel={asMajorSection ? "h3" : "h4"}
                onOpen={() => onOpen(item)}
              />
            ))}
          </div>

          <div className="flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              className={cn(btnDarkSm, "min-h-11 px-5 text-xs tracking-wide")}
            >
              <span>
                {expanded
                  ? group.collapseLabel
                  : `${group.expandLabel} (${secondaryItems.length} more)`}
              </span>
              <ChevronDown
                className={cn(
                  "size-4 text-amber transition-transform duration-200",
                  expanded && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function CredentialCard({
  item,
  headingLevel = "h4",
  onOpen,
}: {
  item: CertificateItem
  headingLevel?: "h3" | "h4"
  onOpen: () => void
}) {
  const Heading = headingLevel

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-card transition-colors duration-200 hover:border-amber/45">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${item.title} — ${item.issuer}, ${item.year}. Open certificate details`}
        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-white/[0.06] bg-white text-left focus-visible:outline-offset-[-3px]"
      >
        <img
          src={item.image}
          alt=""
          width={1400}
          height={990}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="size-full object-cover object-top"
        />
        {item.badge ? (
          <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-ink/85 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-bright backdrop-blur-sm">
            {item.badge}
          </span>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3">
          <ProviderBadge item={item} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white/85">{item.issuer}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              {item.year}
            </p>
          </div>
        </div>

        <Heading className="mt-4 text-[16px] font-bold leading-snug tracking-[-0.02em] text-white">
          <button
            type="button"
            onClick={onOpen}
            className="text-left transition-colors hover:text-bright focus-visible:text-bright"
          >
            {item.shortTitle ?? item.title}
          </button>
        </Heading>

        <p className="mt-1.5 text-xs leading-relaxed text-white/55">{item.via}</p>

        <div className="mt-3">
          <span className="inline-flex rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-white/65">
            {item.focus}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex w-full items-center justify-between gap-2 border-t border-white/[0.06] pt-3.5">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 transition-colors hover:text-bright"
            >
              <Eye className="size-3.5" aria-hidden="true" />
              View certificate
            </button>

            {item.credentialUrl ? (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${item.shortTitle ?? item.title} on ${item.issuer}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bright/90 transition-colors hover:text-bright"
              >
                Verify
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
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
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">
          Credential ID
        </p>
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
