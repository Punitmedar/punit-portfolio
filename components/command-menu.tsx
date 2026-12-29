"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { CornerDownLeft, FileText, Search } from "lucide-react"
import { content } from "@/content"
import { BrandIcon } from "@/components/brand-icon"
import { cn } from "@/lib/utils"

type CommandItem = {
  id: string
  label: string
  hint: string
  href: string
  kind: "section" | "link"
  download?: string
  icon?: "resume" | "mail" | "github" | "linkedin"
}

function OptionIcon({ item }: { item: CommandItem }) {
  if (item.kind === "section") return <span className="text-[11px] font-semibold">#</span>
  if (item.icon === "resume") return <FileText className="size-3.5" aria-hidden="true" />
  return <BrandIcon name={item.icon ?? "mail"} className="size-3.5" />
}

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const items = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = content.nav.map((item) => ({
      id: item.id,
      label: item.label,
      hint: "Section",
      href: `#${item.id}`,
      kind: "section",
    }))
    const extras: CommandItem[] = [
      {
        id: "resume",
        label: "Download résumé",
        hint: "PDF",
        href: content.resumePdfUrl,
        download: content.resumePdfName,
        kind: "link",
        icon: "resume",
      },
      {
        id: "email",
        label: "Email Punit",
        hint: content.email,
        href: `mailto:${content.email}`,
        kind: "link",
        icon: "mail",
      },
      ...content.socials
        .filter((social) => social.icon !== "mail")
        .map<CommandItem>((social) => ({
          id: social.icon,
          label: social.label,
          hint: "Profile",
          href: social.href,
          kind: "link",
          icon: social.icon as CommandItem["icon"],
        })),
    ]
    return [...sections, ...extras]
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(needle))
  }, [items, query])

  const activate = useCallback(
    (item: CommandItem) => {
      onClose()
      if (item.kind === "section") {
        const id = item.href.slice(1)
        // Wait for the dialog to release the body scroll lock before scrolling.
        window.setTimeout(() => {
          const target = document.getElementById(id)
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
          target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
          window.history.replaceState(null, "", `#${id}`)
        }, 0)
        return
      }
      const link = document.createElement("a")
      link.href = item.href
      if (item.download) {
        link.download = item.download
      } else if (item.href.startsWith("http")) {
        link.target = "_blank"
        link.rel = "noopener noreferrer"
      }
      document.body.appendChild(link)
      link.click()
      link.remove()
    },
    [onClose],
  )

  useEffect(() => {
    if (!open) return
    setQuery("")
    setActiveIndex(0)

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20)

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== "Tab") return
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input',
      )
      if (!nodes || nodes.length === 0) return
      const focusable = Array.from(nodes)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    setActiveIndex((current) => Math.min(current, Math.max(filtered.length - 1, 0)))
  }, [filtered, open])

  useEffect(() => {
    if (!open) return
    const current = filtered[activeIndex]
    if (!current) return
    document.getElementById(`command-option-${current.id}`)?.scrollIntoView({ block: "nearest" })
  }, [activeIndex, filtered, open])

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Let Chinese, Japanese and Korean IMEs finish composing before Enter submits.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((index) =>
        filtered.length ? (index - 1 + filtered.length) % filtered.length : 0,
      )
    } else if (event.key === "Enter") {
      event.preventDefault()
      const item = filtered[activeIndex]
      if (item) activate(item)
    }
  }

  if (!open) return null

  const activeItem = filtered[activeIndex]

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 p-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Jump to a section or link"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-raised shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
          <Search className="size-4 shrink-0 text-white/40" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-autocomplete="list"
            aria-activedescendant={activeItem ? `command-option-${activeItem.id}` : undefined}
            aria-label="Jump to a section or link"
            placeholder="Jump to a section…"
            autoComplete="off"
            spellCheck={false}
            className="h-14 w-full bg-transparent text-base text-white placeholder:text-white/35 focus-visible:outline-none"
          />
          <kbd className="hidden shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-white/55 sm:block">
            ESC
          </kbd>
        </div>

        <ul
          id="command-list"
          role="listbox"
          aria-label="Jump to"
          className="max-h-[min(420px,55vh)] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-white/60">
              No matches. Try &ldquo;projects&rdquo; or &ldquo;r&eacute;sum&eacute;&rdquo;.
            </li>
          ) : (
            filtered.map((item, index) => (
              <li
                key={item.id}
                id={`command-option-${item.id}`}
                role="option"
                aria-selected={index === activeIndex}
              >
                <a
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault()
                    activate(item)
                  }}
                  onMouseMove={() => setActiveIndex(index)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                    index === activeIndex ? "bg-amber/10 text-white" : "text-white/65",
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber">
                    <OptionIcon item={item} />
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
                  <span className="hidden max-w-[45%] truncate font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 sm:block">
                    {item.hint}
                  </span>
                  {index === activeIndex ? (
                    <CornerDownLeft className="size-3.5 shrink-0 text-bright" aria-hidden="true" />
                  ) : null}
                </a>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
          <span>&uarr; &darr; to move</span>
          <span>Enter to jump</span>
        </div>
      </div>
    </div>
  )
}
