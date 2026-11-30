import { TrendingDown, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

const tones = {
  blue: 'bg-royal-50 text-royal-600',
  gold: 'bg-gold-50 text-gold-600',
  teal: 'bg-teal-50 text-teal-600',
  rose: 'bg-rose-50 text-rose-600',
  violet: 'bg-violet-50 text-violet-600',
  green: 'bg-emerald-50 text-emerald-600',
}

export default function DashboardCard({ icon: Icon, label, value, hint, trend, tone = 'blue', to, className, style }) {
  const Wrapper = to ? Link : 'div'
  return (
    <Wrapper
      to={to}
      style={style}
      className={cn('card group animate-fade-up relative flex flex-col gap-4 overflow-hidden p-5 transition duration-300', to && 'hover:-translate-y-0.5 hover:shadow-lift', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={cn('flex size-11 items-center justify-center rounded-xl transition group-hover:scale-105', tones[tone])}>
          <Icon className="size-5" />
        </span>
        {trend !== undefined && (
          <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold', trend >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')}>
            {trend >= 0 ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div>
        <p className="text-[28px] leading-none font-extrabold tracking-tight text-navy-900 tabular-nums">{value}</p>
        <p className="mt-2 text-sm font-semibold text-slate-600">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-slate-400">{hint}</p>}
      </div>
    </Wrapper>
  )
}
