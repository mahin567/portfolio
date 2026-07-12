import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const STATUS_META = {
  LIVE: { label: 'LIVE', color: 'bg-cyan', text: 'text-cyan', border: 'group-hover:border-cyan/50' },
  PROTO: { label: 'PROTOTYPE', color: 'bg-amber', text: 'text-amber', border: 'group-hover:border-amber/50' },
  RSRCH: { label: 'RESEARCH', color: 'bg-violet', text: 'text-violet', border: 'group-hover:border-violet/50' },
  ARCH: { label: 'ARCHIVED', color: 'bg-ink-700', text: 'text-ink-500', border: 'group-hover:border-ink-500/50' },
}

export default function ProjectCard({ project, pid }) {
  const [open, setOpen] = useState(false)
  const meta = STATUS_META[project.status] || STATUS_META.ARCH

  return (
    <motion.div
      layout
      className={`group rounded-lg border border-line bg-panel/50 hover:bg-panel transition-colors ${meta.border}`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center gap-4 px-4 sm:px-5 py-4 text-left"
      >
        <span className="font-mono text-xs text-ink-700 w-8 shrink-0">{String(pid).padStart(2, '0')}</span>
        <span className={`h-2 w-2 rounded-full shrink-0 ${meta.color} ${project.status !== 'ARCH' ? 'animate-blink' : ''}`} />

        <span className="flex-1 min-w-0">
          <span className="block font-display font-medium text-ink-100 truncate">{project.title}</span>
          <span className="block text-sm text-ink-500 truncate">{project.tagline}</span>
        </span>

        <span className={`hidden sm:inline font-mono text-[11px] tracking-wider ${meta.text}`}>
          {meta.label}
        </span>
        <span className="font-mono text-xs text-ink-700">{project.year}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-ink-500"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 border-t border-line/60 ml-12">
              <ul className="space-y-2 mb-4">
                {project.highlights.map((line, i) => (
                  <li key={i} className="text-sm text-ink-300 flex gap-2">
                    <span className="text-ink-700 font-mono shrink-0">›</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-1 rounded border border-line text-ink-500"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
