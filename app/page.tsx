import { TopBar } from "@/components/top-bar"
import { ScrollProgress } from "@/components/scroll-progress"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Certificates } from "@/components/certificates"
import { Journey } from "@/components/journey"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <TopBar />
      <main id="main" className="relative">
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Journey />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
