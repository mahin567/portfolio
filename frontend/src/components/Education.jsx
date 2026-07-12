import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function Education({ education }) {
  return (
    <section id="education" className="max-w-5xl mx-auto px-5 py-24 scroll-mt-16">
      <SectionHeader module="04 · education" title="Timeline" />

      <div className="space-y-4">
        {education.map((entry) => (
          <Reveal key={entry.id}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 rounded-lg border border-line bg-panel/50 px-5 py-5">
              <span className="font-mono text-sm text-cyan shrink-0">
                {entry.start_year} — {entry.end_year}
              </span>
              <span className="hidden sm:block h-8 w-px bg-line" />
              <div>
                <p className="font-display font-medium text-ink-100">{entry.credential}</p>
                <p className="text-sm text-ink-500">{entry.institution}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
