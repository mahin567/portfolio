import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { postContactMessage } from '../api.js'

const CHANNELS = [
  { label: 'email', value: 'mushfiqmahin99@gmail.com', href: 'mailto:mushfiqmahin99@gmail.com' },
  { label: 'phone', value: '+880 1763-746793', href: 'tel:+8801763746793' },
  { label: 'location', value: 'Dhaka, Bangladesh', href: null },
  { label: 'github', value: 'github.com/mahin567', href: 'https://github.com/mahin567' },
  {
    label: 'linkedin',
    value: 'linkedin.com/in/mushfiqur-rahman',
    href: 'https://www.linkedin.com/in/mushfiqur-rahman-9063aa335/',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setState('sending')
    setError('')
    try {
      await postContactMessage(form)
      setState('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setState('error')
      setError(err.message || 'Something went wrong — try emailing me directly.')
    }
  }

  return (
    <section id="contact" className="max-w-5xl mx-auto px-5 py-24 scroll-mt-16">
      <SectionHeader
        module="05 · contact"
        title="Send a packet"
        description="Open a channel below, or fill this in — it posts straight to the backend."
      />

      <div className="grid md:grid-cols-2 gap-8">
        <Reveal>
          <ul className="space-y-3">
            {CHANNELS.map((c) => (
              <li key={c.label} className="flex items-baseline gap-3 font-mono text-sm">
                <span className="text-ink-700 w-16 shrink-0">{c.label}</span>
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noreferrer" className="text-ink-300 hover:text-amber transition-colors truncate">
                    {c.value}
                  </a>
                ) : (
                  <span className="text-ink-300">{c.value}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-line bg-panel/50 p-6">
            <div>
              <label htmlFor="name" className="eyebrow block mb-1.5">name</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-md bg-panel2 border border-line px-3 py-2 text-sm text-ink-100 focus:border-cyan/60 outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="eyebrow block mb-1.5">email</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-md bg-panel2 border border-line px-3 py-2 text-sm text-ink-100 focus:border-cyan/60 outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="eyebrow block mb-1.5">message</label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-md bg-panel2 border border-line px-3 py-2 text-sm text-ink-100 focus:border-cyan/60 outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={state === 'sending'}
              className="w-full px-4 py-2.5 rounded-md bg-amber text-void font-mono text-sm font-medium hover:bg-amber/90 disabled:opacity-60 transition-colors"
            >
              {state === 'sending' ? 'sending…' : 'send message'}
            </button>

            {state === 'sent' && (
              <p className="font-mono text-xs text-cyan">✓ delivered — I'll reply by email soon.</p>
            )}
            {state === 'error' && (
              <p className="font-mono text-xs text-amber">✕ {error}</p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
