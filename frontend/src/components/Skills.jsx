import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

const CATEGORY_LABEL = {
  LANG: 'Languages',
  FRAME: 'Frameworks & Libraries',
  DATA: 'Data & Storage',
  TOOL: 'Tooling & Practice',
}

const CATEGORY_ORDER = ['LANG', 'FRAME', 'DATA', 'TOOL']

function groupSkills(skills) {
  const groups = {}
  for (const skill of skills) {
    groups[skill.category] = groups[skill.category] || []
    groups[skill.category].push(skill)
  }
  return CATEGORY_ORDER.filter((c) => groups[c]).map((c) => ({ category: c, items: groups[c] }))
}

function SkillBar({ name, proficiency, delay }) {
  return (
    <div>
      <div className="flex justify-between font-mono text-xs text-ink-500 mb-1.5">
        <span className="text-ink-300">{name}</span>
        <span>{proficiency}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-panel2 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan to-amber"
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills({ skills }) {
  const groups = groupSkills(skills)

  return (
    <section id="skills" className="max-w-5xl mx-auto px-5 py-24 scroll-mt-16">
      <SectionHeader
        module="02 · skills"
        title="Resource utilization"
        description="What I reach for most, roughly ranked by how much load-bearing work it's done for me."
      />

      <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
        {groups.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.05}>
            <h3 className="eyebrow text-ink-500 mb-4">{CATEGORY_LABEL[group.category]}</h3>
            <div className="space-y-4">
              {group.items.map((skill, i) => (
                <SkillBar key={skill.id} name={skill.name} proficiency={skill.proficiency} delay={i * 0.05} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
