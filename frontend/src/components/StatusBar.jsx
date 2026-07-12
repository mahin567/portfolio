import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const NAV = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#projects', label: 'projects' },
  { href: '#education', label: 'education' },
  { href: '#contact', label: 'contact' },
]

export default function StatusBar({ apiOnline }) {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = time.toLocaleTimeString('en-GB', { hour12: false, timeZone: 'Asia/Dhaka' })

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 border-b border-line/80 bg-void/85 backdrop-blur"
    >
      <div className="max-w-5xl mx-auto px-5 h-12 flex items-center justify-between font-mono text-[11px] sm:text-xs">
        <a href="#top" className="flex items-center gap-2 text-ink-100">
          <span
            className={`h-1.5 w-1.5 rounded-full ${apiOnline ? 'bg-cyan animate-blink' : 'bg-ink-700'}`}
            aria-hidden="true"
          />
          <span className="tracking-widest">mushfiqur@dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-ink-500">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-amber transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-ink-500">
          <span className="hidden sm:inline">{apiOnline ? 'ALL SYSTEMS OPERATIONAL' : 'STATIC MODE'}</span>
          <span className="text-ink-300">{timeStr}</span>
        </div>
      </div>
    </motion.header>
  )
}
