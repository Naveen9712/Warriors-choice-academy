import { useState } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { academy, courses } from '../data/mockData'
import { isEmail } from '../lib/utils'
import Logo from './Logo'
import { NAV_LINKS, scrollToSection } from './Navbar'

export default function Footer() {
  const { toast } = useApp()
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (!isEmail(email)) return toast('Please enter a valid email address.', 'error')
    toast('You’re subscribed to academy updates.', 'success', 'Subscribed')
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-400">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-royal-600/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo tone="light" size={54} />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              A disciplined, mentor-led academy preparing students for JEE, NEET and state entrance exams — in the classroom and on every device.
            </p>
            <p className="mt-5 font-display text-sm tracking-[0.18em] text-gold-400">{academy.tagline}</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Explore</h3>
            <ul className="space-y-2.5 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollToSection(l.id)} className="cursor-pointer transition hover:text-gold-300">
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <Link to="/login" className="transition hover:text-gold-300">Student Login</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Programmes</h3>
            <ul className="space-y-2.5 text-[15px]">
              {courses.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <button onClick={() => scrollToSection('courses')} className="cursor-pointer text-left transition hover:text-gold-300">
                    {c.title.split(' — ')[0]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Reach us</h3>
            <ul className="space-y-3 text-[15px]">
              <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />{academy.address}</li>
              <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-gold-400" />{academy.phone}</li>
              <li className="flex gap-3 break-all"><Mail className="mt-0.5 size-4 shrink-0 text-gold-400" />{academy.email}</li>
              <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-gold-400" />{academy.hours}</li>
            </ul>
            <form onSubmit={subscribe} className="mt-5 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for updates"
                className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-white/5 px-3.5 text-[15px] text-white placeholder:text-slate-500 focus:border-gold-400 focus:outline-none"
                aria-label="Email for updates"
              />
              <button className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gold-500 text-navy-950 transition hover:bg-gold-400" aria-label="Subscribe">
                <Send className="size-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Warrior’s Choice Academy. All rights reserved.</p>
          <p className="text-slate-500">Prototype preview · sample data only</p>
        </div>
      </div>
    </footer>
  )
}
