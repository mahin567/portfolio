import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import profilePhoto from '../assets/profile.jpeg'

const BOOT_LINES = [
  { prompt: '', text: 'Who Am I' },
  { prompt: '', text: 'Mushfiqur Rahman', accent: true },
  { prompt: '', text: 'systemctl status career.service' },
  { prompt: '', text: '● career.service — active (running) since 2021', accent: true },
 
]

function useTypewriter(lines, speed = 16) {
  const [done, setDone] = useState([])
  const [current, setCurrent] = useState('')
  const [lineIndex, setLineIndex] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (lineIndex >= lines.length) {
      setFinished(true)
      return
    }
    const full = lines[lineIndex].text
    if (current.length < full.length) {
      const t = setTimeout(() => setCurrent(full.slice(0, current.length + 1)), speed)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setDone((d) => [...d, lines[lineIndex]])
      setCurrent('')
      setLineIndex((i) => i + 1)
    }, 260)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, lineIndex])

  return { done, current, lineIndex, finished }
}

function FloatingPhotoPanel({ finished }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: finished ? 1 : 0, scale: finished ? 1 : 0.96 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto md:mx-0 w-full max-w-[280px]"
    >
      <div
        className="absolute -inset-[1.5px] rounded-lg opacity-70"
        style={{
          background: 'linear-gradient(135deg, #63d2c8, #e0a458, #63d2c8)',
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.035, 1],
          y: [0, -8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        className="relative rounded-lg overflow-hidden bg-panel shadow-[0_30px_70px_-20px_rgba(99,210,200,0.35)]"
      >
        <motion.span
          className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan/70 z-10"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan/70 z-10"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        />
        <motion.span
          className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan/70 z-10"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        />
        <motion.span
          className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan/70 z-10"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
        />

        <img
          src={profilePhoto}
          alt="MUSHFIQUR RAHMAN"
          className="w-full aspect-[4/5] object-cover grayscale-[15%] contrast-[1.05]"
          draggable={false}
        />

        {/* soft ambient pulse, timed with the breathing scale */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(120% 60% at 50% 100%, rgba(99,210,200,0.35), transparent 70%)',
          }}
        />

      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const { done, current, lineIndex, finished } = useTypewriter(BOOT_LINES)
  const activeLine = BOOT_LINES[lineIndex]

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 w-full grid md:grid-cols-[1.3fr_0.7fr] gap-10 md:gap-12 items-center">
        <div>
          <div className="font-mono text-xs sm:text-sm text-ink-500 mb-8 h-[128px] sm:h-[110px]">
            {done.map((line, i) => (
              <div key={i} className={line.accent ? 'text-cyan' : ''}>
                {line.prompt && <span className="text-ink-700 mr-2">{line.prompt}</span>}
                {line.text}
              </div>
            ))}
            {activeLine && (
              <div className={activeLine.accent ? 'text-cyan' : ''}>
                {activeLine.prompt && <span className="text-ink-700 mr-2">{activeLine.prompt}</span>}
                {current}
                <span className="inline-block w-[7px] h-[1em] bg-amber align-middle ml-0.5 animate-blink" />
              </div>
            )}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: finished ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-cyan text-sm mb-5"
          >
            Building backend systems, hardware-integrated products, and applied ML that hold up under real load.
          </motion.p>

          <motion.h1
            initial="hidden"
            animate={finished ? 'visible' : 'hidden'}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.18, delayChildren: 0.05 } },
            }}
            className="font-display font-semibold text-4xl sm:text-6xl leading-[1.05] tracking-tight text-ink-100"
          >
            {'MUSHFIQUR RAHMAN'.split(' ').map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block mr-[0.28em] bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(100deg, #f4f1ea 30%, #63d2c8 65%, #e0a458 100%)',
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: finished ? 1 : 0, y: finished ? 0 : 16 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-body text-lg sm:text-xl text-ink-300 max-w-2xl"
          >
            Software Engineer based in Dhaka, Bangladesh — shipping Django/React systems, a Raspberry Pi posture
            coach, and a graph-neural-network malware detector.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: finished ? 1 : 0, y: finished ? 0 : 16 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-md bg-amber text-void font-mono text-sm font-medium transition-all duration-300 hover:shadow-[0_0_24px_rgba(224,164,88,0.55)] hover:-translate-y-0.5"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-md border border-line text-ink-100 font-mono text-sm transition-all duration-300 hover:border-cyan hover:text-cyan hover:shadow-[0_0_20px_rgba(99,210,200,0.35)] hover:-translate-y-0.5"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        <FloatingPhotoPanel finished={finished} />
      </div>
    </section>
  )
}