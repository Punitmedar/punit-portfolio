import type { Metadata } from "next"
import { ResumeSheet } from "@/components/resume-sheet"
import { ResumeToolbar } from "@/components/resume-toolbar"
import { content } from "@/content"

export const metadata: Metadata = {
  title: `Résumé — ${content.name.first} ${content.name.last}`,
  description:
    "Résumé of Punit Medar — MCA student at PES University in Bengaluru building full-stack, AI-powered apps with Python, React and FastAPI.",
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/resume",
    siteName: `${content.name.first} ${content.name.last}`,
    title: `Résumé — ${content.name.first} ${content.name.last}`,
    description: content.resume.summary,
  },
}

export default function ResumePage() {
  return (
    <div className="resume-page min-h-[100svh] bg-page">
      <a href="#resume" className="skip-link">
        Skip to r&eacute;sum&eacute;
      </a>
      <ResumeToolbar />
      <main id="resume">
        <ResumeSheet />
      </main>
    </div>
  )
}
