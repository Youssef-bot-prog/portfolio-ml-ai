import { useEffect, useState } from 'react'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')

  useEffect(() => {
    const sections = links.map(l => document.getElementById(l.id))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    )
    sections.forEach(sec => sec && observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 border-b border-slate-200">
      <div className="container-px max-w-6xl mx-auto flex items-center justify-between py-3">
        <a href="#" className="font-semibold tracking-tight">Youssef ehab</a>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-4">
            {links.map(l => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`rounded-xl px-3 py-2 text-sm transition ${
                    active === l.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden rounded-xl border border-slate-300 p-2"
          onClick={() => setOpen(v => !v)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <ul className="container-px max-w-6xl mx-auto py-2">
            {links.map(l => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="block rounded-xl px-3 py-3 text-slate-700 hover:bg-slate-100"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
