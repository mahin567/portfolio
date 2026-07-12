import Reveal from './Reveal.jsx'

export default function SectionHeader({ module, title, description }) {
  return (
    <Reveal className="mb-10">
      <div className="flex items-center gap-3 mb-3">
        <span className="eyebrow text-amber">// {module}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-100">{title}</h2>
      {description && <p className="mt-2 text-ink-500 max-w-2xl">{description}</p>}
    </Reveal>
  )
}
