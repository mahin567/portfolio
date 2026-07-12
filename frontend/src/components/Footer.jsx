export default function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="max-w-5xl mx-auto px-5 py-8 flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-ink-700">
        <span>© {new Date().getFullYear()} Mushfiqur Rahman — built with React &amp; Django</span>
        <span>exit code 0</span>
      </div>
    </footer>
  )
}
