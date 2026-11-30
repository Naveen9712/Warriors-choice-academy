import { useEffect, useState } from 'react'
import { LogIn, Menu, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { cn } from '../lib/utils'
import Logo from './Logo'
import { Button } from './ui'

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'courses', label: 'Courses' },
  { id: 'features', label: 'Features' },
  { id: 'contact', label: 'Contact' },
]

export const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { user } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const current = [...NAV_LINKS].reverse().find((l) => {
        const el = document.getElementById(l.id)
        return el && el.getBoundingClientRect().top < 140
      })
      if (current) setActive(current.id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToSection(id)
  }

  const portal = user ? (user.role === 'admin' ? '/admin' : '/student') : '/login'

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'bg-navy-950/90 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl' : 'bg-transparent')}>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => go('home')} aria-label="Warrior's Choice Academy home">
          <Logo tone="light" size={46} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={cn('relative cursor-pointer rounded-lg px-4 py-2 text-[15px] font-medium transition', active === l.id ? 'text-white' : 'text-slate-300 hover:text-white')}
            >
              {l.label}
              <span className={cn('absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold-400 transition-transform', active === l.id ? 'scale-x-100' : 'scale-x-0')} />
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="gold" icon={LogIn} onClick={() => navigate(portal)}>
            {user ? 'Go to Dashboard' : 'Student Login'}
          </Button>
        </div>

        <button onClick={() => setOpen((o) => !o)} className="cursor-pointer rounded-xl p-2.5 text-white hover:bg-white/10 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* mobile menu */}
      <div className={cn('overflow-hidden border-t border-white/10 bg-navy-950/97 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden', open ? 'max-h-[420px]' : 'max-h-0 border-transparent')}>
        <nav className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className={cn('h-12 cursor-pointer rounded-xl px-4 text-left text-base font-medium', active === l.id ? 'bg-white/10 text-white' : 'text-slate-300')}>
              {l.label}
            </button>
          ))}
          <Button variant="gold" size="lg" icon={LogIn} className="mt-2 w-full" onClick={() => navigate(portal)}>
            {user ? 'Go to Dashboard' : 'Student Login'}
          </Button>
        </nav>
      </div>
    </header>
  )
}
