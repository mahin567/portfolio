import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-5 py-24 scroll-mt-16">
      <SectionHeader module="01 · about" title="README.md" />

      <Reveal delay={0.05}>
        <div className="rounded-lg border border-line bg-panel/60 overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line bg-panel2">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
            <span className="ml-3 font-mono text-xs text-ink-500">about.md</span>
          </div>
          <div className="p-6 sm:p-8 font-body text-ink-300 leading-relaxed space-y-4">
            <p>
              I'm a software engineer and web developer passionate about backend systems, scalable
              architectures, and impactful digital solutions. I like problems that touch more than
              one layer of the stack — an ERP that has to reconcile real invoices, a Raspberry Pi
              that has to physically correct someone's posture, a graph neural network that has to
              stay interpretable under adversarial pressure.
            </p>
            <p>
              Currently finishing a B.Sc. in Computer Science and Engineering at United International
              University (UIU), while building production and research projects in parallel — from a
              full Django/PostgreSQL ERP system to an Odoo fund-accounting module to a behavioral
              malware detector built on GraphSAGE.
            </p>
            <p className="text-ink-500 font-mono text-sm pt-2 border-t border-line/60">
              currently: Dhaka, Bangladesh · open to: backend / full-stack roles
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
