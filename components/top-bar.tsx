"use client"

import { useCallback, useEffect, useState } from "react"
import { FileText, MapPin, Menu, Search, X } from "lucide-react"
import { content } from "@/content"
import { BrandIcon } from "@/components/brand-icon"
import { CommandMenu } from "@/components/command-menu"
import { cn } from "@/lib/utils"

export function TopBar() {
  const [activeSection, setActiveSection] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    const targets: HTMLElement[] = []
    const hero = document.getElementById("top")
    if (hero) targets.push(hero)
    content.nav.forEach((item) => {
      const section = document.getElementById(item.id)
      if (section) targets.push(section)
    })
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const id = entry.target.id
          setActiveSection(id === "top" ? "" : id)
        })
      },
      { rootMargin: "-38% 0px -58% 0px", threshold: 0 },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setMenuOpen(false)
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-page/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <a
            href="#top"
            className="shrink-0 text-lg font-extrabold tracking-[-0.03em] text-white"
            onClick={() => setMenuOpen(false)}
          >
            {content.name.first}
            <span className="text-amber">.</span>
            <span className="sr-only">Back to top</span>
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-0.5 md:flex">
            {content.nav.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "rounded-full border px-3 py-2 text-sm transition-colors lg:px-3.5",
                    active
                      ? "border-amber/25 bg-amber/10 text-bright"
                      : "border-transparent text-white/60 hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Jump to a section (Command or Control + K)"
              aria-keyshortcuts="Meta+K Control+K"
              className="hidden h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs text-white/55 transition-colors hover:border-amber/40 hover:text-white lg:inline-flex"
            >
              <Search className="size-4" aria-hidden="true" />
              <span>Jump to</span>
              <kbd className="ml-1 rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-white/60">
                &#8984;K
              </kbd>
            </button>

            <a
              href={content.resumePdfUrl}
              download={content.resumePdfName}
              aria-label="Download résumé (PDF)"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-amber px-3.5 text-sm font-bold text-black transition-colors hover:bg-bright sm:px-4"
            >
              <FileText className="size-4" aria-hidden="true" />
              R&eacute;sum&eacute;
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-page px-5 pb-10 pt-6 md:hidden"
        >
            <nav aria-label="Sections" className="flex flex-col">
              {content.nav.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.07] py-4 text-2xl font-extrabold tracking-[-0.03em] text-white"
                >
                  {item.label}
                  <span className="font-mono text-xs font-medium tracking-[0.2em] text-bright">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-4">
              <a
                href={`mailto:${content.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/70"
              >
                <BrandIcon name="mail" className="size-4 text-amber" />
                {content.email}
              </a>
              <p className="inline-flex items-center gap-2 text-sm text-white/50">
                <MapPin className="size-4 text-amber" aria-hidden="true" />
                {content.location}
              </p>
              <ul className="flex items-center gap-3">
                {content.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      {...(social.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      aria-label={social.label}
                      className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70"
                    >
                      <BrandIcon name={social.icon} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
        </div>
      ) : null}

      <CommandMenu open={searchOpen} onClose={closeSearch} />
    </>
  )
}
