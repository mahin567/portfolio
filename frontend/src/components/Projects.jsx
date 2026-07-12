import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects({ projects }) {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-5 py-24 scroll-mt-16">
      <SectionHeader
        module="03 · projects"
        title="Process monitor"
        description="Everything I'm running or have shipped, ordered like a process list — click a row to expand it."
      />

      <div className="space-y-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={Math.min(i * 0.05, 0.3)}>
            <ProjectCard project={project} pid={i + 1} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
