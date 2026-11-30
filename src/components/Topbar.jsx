import { useEffect, useMemo, useRef, useState } from 'react'
import { Bell, ChevronDown, CornerDownLeft, LogOut, Menu, Search, Settings, User } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formatDate } from '../data/mockData'
import { cn } from '../lib/utils'
import { Avatar } from './ui'

function useClickOutside(ref, onOutside) {
  useEffect(() => {
    const handler = (e) => ref.current && !ref.current.contains(e.target) && onOutside()
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [ref, onOutside])
}

export default function Topbar({ user, items, onMenu, onLogout, base, title, avatarSrc }) {
  const { announcements, unreadCount } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const searchRef = useRef(null)
  const notifRef = useRef(null)
  const menuRef = useRef(null)
  useClickOutside(searchRef, () => setSearchOpen(false))
  useClickOutside(notifRef, () => setNotifOpen(false))
  useClickOutside(menuRef, () => setMenuOpen(false))

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? items.filter((i) => i.label.toLowerCase().includes(q) || i.keywords?.some((k) => k.includes(q))) : items.slice(0, 6)
  }, [items, query])

  const go = (to) => {
    navigate(to)
    setQuery('')
    setSearchOpen(false)
  }

  const greeting = (() => {
    const h = new Date().getHours()
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  })()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-lg">
      <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button onClick={onMenu} className="-ml-1 cursor-pointer rounded-xl p-2.5 text-navy-900 hover:bg-slate-100 lg:hidden" aria-label="Open menu">
          <Menu className="size-5" />
        </button>

        <div className="hidden min-w-0 sm:block">
          <p className="text-xs font-medium text-slate-400">{greeting}, {user?.name?.split(' ')[0]}</p>
          <p className="truncate text-[15px] font-bold text-navy-900">{title}</p>
        </div>

        {/* quick search */}
        <div ref={searchRef} className="relative ml-auto w-full max-w-xs sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSearchOpen(true)
            }}
            onFocus={() => setSearchOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && matches[0]) go(matches[0].to)
              if (e.key === 'Escape') setSearchOpen(false)
            }}
            placeholder="Jump to a page…"
            className="h-11 w-full rounded-xl border border-transparent bg-slate-100/80 pr-3 pl-10 text-[15px] transition placeholder:text-slate-400 focus:border-royal-200 focus:bg-white focus:ring-4 focus:ring-royal-100 focus:outline-none"
            aria-label="Search pages"
          />
          {searchOpen && (
            <div className="animate-scale-in absolute top-full right-0 left-0 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lift">
              {matches.length ? (
                matches.map((m, i) => (
                  <button key={m.to} onClick={() => go(m.to)} className={cn('flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-royal-50', i === 0 && query && 'bg-royal-50/60')}>
                    <m.icon className="size-4 text-royal-600" />
                    <span className="flex-1 font-medium text-navy-900">{m.label}</span>
                    {i === 0 && query && <CornerDownLeft className="size-3.5 text-slate-400" />}
                  </button>
                ))
              ) : (
                <p className="px-3 py-4 text-center text-sm text-slate-500">No pages match “{query}”.</p>
              )}
            </div>
          )}
        </div>

        {/* notifications */}
        <div ref={notifRef} className="relative">
          <button onClick={() => setNotifOpen((o) => !o)} className="relative cursor-pointer rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-navy-900" aria-label={`Notifications, ${unreadCount} unread`}>
            <Bell className="size-5" />
            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 flex size-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">{unreadCount}</span>}
          </button>
          {notifOpen && (
            <div className="animate-scale-in fixed inset-x-3 top-[76px] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift sm:absolute sm:inset-x-auto sm:top-full sm:right-0 sm:mt-2 sm:w-96">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <p className="font-bold text-navy-900">Notifications</p>
                <span className="text-xs font-semibold text-royal-600">{unreadCount} unread</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {announcements.slice(0, 5).map((a) => (
                  <Link key={a.id} to={`${base}/announcements`} onClick={() => setNotifOpen(false)} className="flex gap-3 border-b border-slate-50 px-4 py-3 transition hover:bg-slate-50">
                    <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', a.read ? 'bg-slate-200' : 'bg-royal-500')} />
                    <span className="min-w-0">
                      <span className={cn('block truncate text-sm', a.read ? 'text-slate-600' : 'font-semibold text-navy-900')}>{a.title}</span>
                      <span className="text-xs text-slate-400">{a.category} · {formatDate(a.date, { day: 'numeric', month: 'short' })}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link to={`${base}/announcements`} onClick={() => setNotifOpen(false)} className="block py-3 text-center text-sm font-semibold text-royal-600 hover:bg-royal-50">
                View all announcements
              </Link>
            </div>
          )}
        </div>

        {/* profile menu */}
        <div ref={menuRef} className="relative">
          <button onClick={() => setMenuOpen((o) => !o)} className="flex cursor-pointer items-center gap-2 rounded-xl p-1 pr-2 transition hover:bg-slate-100" aria-label="Account menu">
            <Avatar name={user?.name} src={avatarSrc} size={38} />
            <ChevronDown className="hidden size-4 text-slate-400 sm:block" />
          </button>
          {menuOpen && (
            <div className="animate-scale-in absolute top-full right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lift">
              <div className="px-3 py-2.5">
                <p className="truncate text-sm font-bold text-navy-900">{user?.name}</p>
                <p className="truncate text-xs text-slate-500">{user?.email}</p>
              </div>
              <div className="my-1 h-px bg-slate-100" />
              {user?.role === 'student' ? (
                <Link to="/student/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-800 hover:bg-slate-50">
                  <User className="size-4 text-slate-500" /> My Profile
                </Link>
              ) : (
                <Link to="/admin/settings" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-800 hover:bg-slate-50">
                  <Settings className="size-4 text-slate-500" /> Settings
                </Link>
              )}
              <button onClick={onLogout} className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50">
                <LogOut className="size-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
