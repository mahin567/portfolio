import { useEffect, useState } from 'react'
import StatusBar from './components/StatusBar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { fetchStatus, fetchSkills, fetchProjects, fetchEducation } from './api.js'
import { fallbackSkills, fallbackProjects, fallbackEducation } from './data/fallbackData.js'

export default function App() {
  const [apiOnline, setApiOnline] = useState(false)
  const [skills, setSkills] = useState(fallbackSkills)
  const [projects, setProjects] = useState(fallbackProjects)
  const [education, setEducation] = useState(fallbackEducation)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        await fetchStatus()
        const [s, p, e] = await Promise.all([fetchSkills(), fetchProjects(), fetchEducation()])
        if (cancelled) return
        if (s?.length) setSkills(s)
        if (p?.length) setProjects(p)
        if (e?.length) setEducation(e)
        setApiOnline(true)
      } catch {
        // Backend unreachable (e.g. free-tier cold start) — fallback data already loaded.
        if (!cancelled) setApiOnline(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <StatusBar apiOnline={apiOnline} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Education education={education} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
