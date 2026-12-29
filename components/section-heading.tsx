import type { ElementType } from "react"
import { cn } from "@/lib/utils"
import { ScribbleUnderline } from "@/components/doodles"

type SectionHeadingProps = {
  lines: readonly [string, string]
  id?: string
  underline?: boolean
  align?: "left" | "right"
  as?: ElementType
  className?: string
}

export function SectionHeading({
  lines,
  id,
  underline = false,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-sans text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.5rem]",
        align === "right" && "lg:text-right",
        className,
      )}
    >
      <span className="block text-white">{lines[0]}</span>
      <span className="relative inline-block">
        <span className="block bg-gradient-to-r from-bright via-bright to-amber bg-clip-text pb-1 text-transparent">
          {lines[1]}
        </span>
        {underline ? (
          <ScribbleUnderline className="pointer-events-none absolute -bottom-2 left-0 h-3 w-[78%] text-bright/85" />
        ) : null}
      </span>
    </Tag>
  )
}
