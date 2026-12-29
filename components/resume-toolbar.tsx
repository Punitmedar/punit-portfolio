"use client"

import Link from "next/link"
import { ArrowLeft, Download } from "lucide-react"
import { content } from "@/content"

export function ResumeToolbar() {
  return (
    <header className="resume-no-print sticky top-0 z-50 border-b border-white/[0.07] bg-page/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link
          href="/"
          className="shrink-0 text-lg font-extrabold tracking-[-0.03em] text-white"
        >
          {content.name.first}
          <span className="text-amber">.</span>
          <span className="sr-only">Back to the portfolio home</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/12 bg-raised px-3.5 text-sm font-semibold text-white transition-colors hover:border-amber/50 sm:px-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Portfolio</span>
            <span className="sr-only sm:hidden">Back to portfolio</span>
          </Link>
          <a
            href={content.resumePdfUrl}
            download={content.resumePdfName}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-amber px-3.5 text-sm font-bold text-black transition-colors hover:bg-bright sm:px-4"
          >
            <Download className="size-4" aria-hidden="true" />
            Download PDF
          </a>
        </div>
      </div>
    </header>
  )
}
