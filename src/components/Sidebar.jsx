import { LogOut, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../lib/utils'
import Logo from './Logo'
import { Avatar } from './ui'

export default function Sidebar({ items, open, onClose, onLogout, user, roleLabel, avatarSrc }) {
  return (
    <>
      {/* mobile overlay */}
      <div
        className={cn('fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm transition-opacity lg:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
        onClick={onClose}
        aria-hidden
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-navy-900 text-slate-300 transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0 shadow-2xl' : '-translate-x-full',
        )}
        aria-label="Sidebar"
      >
        {/* subtle texture */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-20 size-64 rounded-full bg-royal-600/25 blur-3xl" />
          <div className="absolute -right-24 bottom-24 size-56 rounded-full bg-gold-500/10 blur-3xl" />
        </div>

        <div className="relative flex h-[72px] items-center justify-between px-5">
          <Logo tone="light" size={40} compact />
          <button onClick={onClose} className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>

        <div className="relative mx-4 mb-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <Avatar name={user?.name} src={avatarSrc} size={40} />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">{user?.name}</p>
            <p className="truncate text-xs text-gold-300">{roleLabel}</p>
          </div>
        </div>

        <nav className="scrollbar-thin relative flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
          {items.map(({ to, label, icon: Icon, badge, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'group relative flex h-11 items-center gap-3 rounded-xl px-3 text-[14px] font-medium transition',
                  isActive ? 'bg-gradient-to-r from-white/[0.13] to-white/[0.04] text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-gold-400" />}
                  <Icon className={cn('size-[18px] shrink-0', isActive ? 'text-gold-400' : 'text-slate-500 group-hover:text-slate-300')} />
                  <span className="flex-1 truncate">{label}</span>
                  {badge > 0 && <span className="rounded-md bg-gold-500 px-1.5 py-0.5 text-[11px] font-bold text-navy-950">{badge}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="relative border-t border-white/10 p-3">
          <button
            onClick={onLogout}
            className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-[14px] font-medium text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-300"
          >
            <LogOut className="size-[18px]" />
            Logout
          </button>
          <p className="mt-2 px-3 font-display text-[9.5px] tracking-[0.1em] whitespace-nowrap text-slate-500">MANY ARE CALLED… FEW CHOSEN.</p>
        </div>
      </aside>
    </>
  )
}
