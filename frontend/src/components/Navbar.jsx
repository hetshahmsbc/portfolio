import { useEffect, useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { profile } from '../data/resume'
import useScrollSpy from '../hooks/useScrollSpy'
import Controls from './Controls'

const links = [
  { href: 'about', label: 'About' },
  { href: 'experience', label: 'Experience' },
  { href: 'projects', label: 'Projects' },
  { href: 'skills', label: 'Skills' },
  { href: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(['home', ...links.map((l) => l.href)])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line/5 bg-page/80 backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-bold tracking-tight text-heading">
          Het <span className="gradient-text">Shah</span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={`#${l.href}`}
                className={`relative text-sm font-medium transition-colors hover:text-accent-cyan ${
                  active === l.href ? 'text-accent-cyan' : 'text-body'
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-accent-gradient transition-all duration-300 ${
                    active === l.href ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            </li>
          ))}
          <li>
            <Controls />
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="text-2xl text-heading md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line/5 bg-page/95 px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={`#${l.href}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2 transition-colors hover:text-accent-cyan ${
                    active === l.href ? 'text-accent-cyan' : 'text-body'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-line/5 pt-4">
            <Controls />
          </div>
        </div>
      )}
    </header>
  )
}
