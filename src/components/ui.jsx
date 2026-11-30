import { Inbox, Loader2, Search, X } from 'lucide-react'
import { cn, initials } from '../lib/utils'

// ── Button ───────────────────────────────────────────────────
const variants = {
  primary: 'bg-royal-600 text-white hover:bg-royal-700 shadow-[0_8px_20px_-8px_rgb(31_79_214/0.6)]',
  gold: 'bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 hover:brightness-105 shadow-gold',
  navy: 'bg-navy-900 text-white hover:bg-navy-800',
  outline: 'border border-slate-200 bg-white text-navy-900 hover:border-royal-200 hover:bg-royal-50',
  ghost: 'text-slate-600 hover:bg-slate-100 hover:text-navy-900',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
  'danger-soft': 'bg-rose-50 text-rose-700 hover:bg-rose-100',
  'outline-light': 'border border-white/25 text-white hover:bg-white/10',
}
const sizes = {
  sm: 'h-9 px-3 text-sm gap-1.5 rounded-lg',
  md: 'h-11 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-[15px] gap-2 rounded-xl',
  icon: 'h-10 w-10 rounded-xl justify-center',
}

export function Button({ variant = 'primary', size = 'md', loading, icon: Icon, iconRight: IconRight, className, children, disabled, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55',
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : Icon && <Icon className="size-4" />}
      {children}
      {IconRight && !loading && <IconRight className="size-4" />}
    </button>
  )
}

// ── Badge ────────────────────────────────────────────────────
const tones = {
  blue: 'bg-royal-50 text-royal-700 ring-royal-100',
  gold: 'bg-gold-50 text-gold-700 ring-gold-100',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  red: 'bg-rose-50 text-rose-700 ring-rose-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  slate: 'bg-slate-100 text-slate-600 ring-slate-200',
  teal: 'bg-teal-50 text-teal-700 ring-teal-100',
  navy: 'bg-navy-900 text-white ring-navy-800',
  purple: 'bg-violet-50 text-violet-700 ring-violet-100',
}

export function Badge({ tone = 'slate', dot, className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset', tones[tone], className)}>
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

export const statusTone = {
  Active: 'green', Paid: 'green', Success: 'green', completed: 'green', Completed: 'green', Published: 'green',
  pending: 'amber', Pending: 'amber', Due: 'amber', Partial: 'amber', 'On Hold': 'amber', 'On Leave': 'amber', Draft: 'slate', Scheduled: 'blue',
  submitted: 'blue', Submitted: 'blue', upcoming: 'blue', available: 'gold',
  Overdue: 'red', Failed: 'red', Inactive: 'slate', live: 'red',
}

// ── Page header ──────────────────────────────────────────────
export function PageHeader({ title, subtitle, actions, className }) {
  return (
    <div className={cn('mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-[28px]">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-[15px] text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

// ── Inputs ───────────────────────────────────────────────────
export function SearchInput({ value, onChange, placeholder = 'Search…', className }) {
  return (
    <div className={cn('relative', className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input h-11 pr-9 pl-10 [&::-webkit-search-cancel-button]:hidden"
        aria-label={placeholder}
      />
      {value && (
        <button type="button" onClick={() => onChange('')} className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600" aria-label="Clear search">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

export function Field({ label, error, hint, required, children, className }) {
  return (
    <label className={cn('block', className)}>
      {label && (
        <span className="mb-1.5 block text-sm font-semibold text-navy-800">
          {label}
          {required && <span className="text-rose-500"> *</span>}
        </span>
      )}
      {children}
      {error ? <span className="mt-1.5 block text-xs font-medium text-rose-600">{error}</span> : hint && <span className="mt-1.5 block text-xs text-slate-500">{hint}</span>}
    </label>
  )
}

export function Select({ value, onChange, options, className, ...props }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={cn('input h-11 cursor-pointer pr-9', className)} {...props}>
      {options.map((o) => {
        const opt = typeof o === 'string' ? { value: o, label: o } : o
        return (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        )
      })}
    </select>
  )
}

// ── Tabs ─────────────────────────────────────────────────────
export function Tabs({ tabs, value, onChange, className }) {
  return (
    <div className={cn('no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1', className)} role="tablist">
      <div className="flex gap-1 rounded-xl bg-slate-100/80 p-1">
        {tabs.map((t) => {
          const active = value === t.value
          return (
            <button
              key={t.value}
              role="tab"
              aria-selected={active}
              onClick={() => onChange(t.value)}
              className={cn(
                'flex h-9 cursor-pointer items-center gap-2 rounded-lg px-3.5 text-sm font-semibold whitespace-nowrap transition',
                active ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-900',
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span className={cn('rounded-md px-1.5 text-xs', active ? 'bg-royal-50 text-royal-700' : 'bg-slate-200/70 text-slate-500')}>{t.count}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Avatar ───────────────────────────────────────────────────
const avatarPalette = ['bg-royal-100 text-royal-700', 'bg-gold-100 text-gold-700', 'bg-teal-100 text-teal-700', 'bg-violet-100 text-violet-700', 'bg-rose-100 text-rose-700', 'bg-emerald-100 text-emerald-700', 'bg-sky-100 text-sky-700']

export function Avatar({ name, src, size = 40, online, className }) {
  const hash = [...(name || '')].reduce((a, c) => a + c.charCodeAt(0), 0)
  return (
    <span className={cn('relative inline-flex shrink-0', className)} style={{ width: size, height: size }}>
      {src ? (
        <img src={src} alt={name} className="size-full rounded-full object-cover" />
      ) : (
        <span className={cn('flex size-full items-center justify-center rounded-full font-bold', avatarPalette[hash % avatarPalette.length])} style={{ fontSize: size * 0.36 }}>
          {initials(name)}
        </span>
      )}
      {online !== undefined && (
        <span className={cn('absolute right-0 bottom-0 rounded-full ring-2 ring-white', online ? 'bg-emerald-500' : 'bg-slate-300')} style={{ width: size * 0.28, height: size * 0.28 }} />
      )}
    </span>
  )
}

// ── Progress ─────────────────────────────────────────────────
export function ProgressBar({ value, color = '#2f66f0', className, height = 8 }) {
  return (
    <div className={cn('w-full overflow-hidden rounded-full bg-slate-100', className)} style={{ height }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }} />
    </div>
  )
}

// ── States ───────────────────────────────────────────────────
export function EmptyState({ icon: Icon = Inbox, title, message, action, className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-14 text-center', className)}>
      <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-royal-50 text-royal-600">
        <Icon className="size-6" />
      </span>
      <h3 className="text-base font-bold text-navy-900">{title}</h3>
      {message && <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-xl bg-slate-200/70', className)} />
}

export function SkeletonGrid({ count = 6, className = 'h-40' }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className={className} />
      ))}
    </div>
  )
}

// ── Responsive table: real table ≥ md, stacked cards on phones ──
export function ResponsiveTable({ columns, rows, rowKey = 'id', empty, mobileTitle, onRowClick }) {
  if (!rows.length) return empty || <EmptyState title="Nothing to show" message="Try a different search or filter." />
  return (
    <>
      <div className="card hidden overflow-hidden md:block">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                {columns.map((c) => (
                  <th key={c.key} className={cn('px-4 py-3 text-xs font-semibold whitespace-nowrap text-slate-500', c.align === 'right' && 'text-right')}>
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r[rowKey]} onClick={onRowClick ? () => onRowClick(r) : undefined} className={cn('transition hover:bg-royal-50/40', onRowClick && 'cursor-pointer')}>
                  {columns.map((c) => (
                    <td key={c.key} className={cn('px-4 py-3.5 align-middle text-navy-800', c.align === 'right' && 'text-right whitespace-nowrap', c.className)}>
                      {c.render ? c.render(r) : r[c.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="space-y-3 md:hidden">
        {rows.map((r) => (
          <div key={r[rowKey]} className="card p-4" onClick={onRowClick ? () => onRowClick(r) : undefined}>
            {mobileTitle && <div className="mb-3 border-b border-slate-100 pb-3">{mobileTitle(r)}</div>}
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              {columns
                .filter((c) => !c.hideOnMobile)
                .map((c) => (
                  <div key={c.key} className="contents">
                    <dt className="text-slate-500">{c.label}</dt>
                    <dd className="min-w-0 text-right font-medium text-navy-800">{c.render ? c.render(r) : r[c.key]}</dd>
                  </div>
                ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  )
}

export function SectionCard({ title, action, children, className, bodyClass }) {
  return (
    <section className={cn('card', className)}>
      {(title || action) && (
        <header className="flex items-center justify-between gap-3 px-5 pt-5">
          <h2 className="text-base font-bold text-navy-900">{title}</h2>
          {action}
        </header>
      )}
      <div className={cn('p-5', bodyClass)}>{children}</div>
    </section>
  )
}
