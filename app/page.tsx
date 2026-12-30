// Layout Components
import { Footer, Navigation, ProgressBar } from "@/components/layout"

// Section Components
import {
  AboutSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  HeroSection,
  SkillsSection,
} from "@/components/sections"

// Shared Components
import { ParallaxBackground } from "@/components/shared"

export default function Portfolio() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-slate-900 focus:text-white focus:underline"
      >
        Skip to main content
      </a>
      <ParallaxBackground />
      <ProgressBar />
      <header>
        <Navigation />
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen text-white overflow-x-hidden relative"
      >
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
