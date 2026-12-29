import { content } from "@/content"
import { BrandIcon } from "@/components/brand-icon"
import { containerWide } from "@/components/ui"

export function Footer() {
  const year = new Date().getFullYear()
  const fullName = `${content.name.first} ${content.name.last}`

  return (
    <footer className="relative border-t border-white/[0.07] bg-page">
      <div className={`${containerWide} flex flex-col items-center justify-between gap-5 py-8 sm:flex-row`}>
        <div className="text-center sm:text-left">
          <p className="text-base font-extrabold tracking-[-0.02em] text-white">
            {fullName}
            <span className="text-amber">.</span>
          </p>
          <p className="mt-1 text-pretty font-mono text-[11px] leading-relaxed text-white/55">
            &copy; {year} {fullName} &middot; {content.footer.note}
          </p>
        </div>

        <ul className="flex items-center gap-3">
          {content.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                {...(social.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={
                  social.icon === "mail" ? `Email ${content.name.first}` : `${social.label} profile`
                }
                className="inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:border-amber/50 hover:text-bright"
              >
                <BrandIcon name={social.icon} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
