import { cn } from "@/lib/utils"

type SectionLabelProps = {
  index: string
  label: string
  align?: "left" | "right"
  className?: string
}

export function SectionLabel({ index, label, align = "left", className }: SectionLabelProps) {
  const right = align === "right"

  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-bright",
        right && "justify-start lg:justify-end",
        className,
      )}
    >
      <span>
        <span className="text-bright/60">{index}</span>
        <span className="mx-2 text-bright/40">/</span>
        {label}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-12 shrink-0 sm:w-16",
          right
            ? "bg-gradient-to-l from-bright/70 to-transparent"
            : "bg-gradient-to-r from-bright/70 to-transparent",
        )}
      />
    </p>
  )
}
