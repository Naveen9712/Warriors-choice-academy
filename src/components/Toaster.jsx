import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn } from '../lib/utils'

const styles = {
  success: { icon: CheckCircle2, bar: 'bg-emerald-500', iconCls: 'text-emerald-500' },
  error: { icon: XCircle, bar: 'bg-rose-500', iconCls: 'text-rose-500' },
  warning: { icon: AlertCircle, bar: 'bg-amber-500', iconCls: 'text-amber-500' },
  info: { icon: Info, bar: 'bg-royal-500', iconCls: 'text-royal-500' },
}

export default function Toaster() {
  const { toasts, dismissToast } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-3 top-3 z-[100] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-5 sm:top-5 sm:items-end" aria-live="polite">
      {toasts.map((t) => {
        const s = styles[t.type] || styles.info
        const Icon = s.icon
        return (
          <div key={t.id} className="animate-slide-in pointer-events-auto relative flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-3.5 pr-3 pl-4 shadow-lift">
            <span className={cn('absolute inset-y-0 left-0 w-1', s.bar)} />
            <Icon className={cn('mt-0.5 size-5 shrink-0', s.iconCls)} />
            <div className="min-w-0 flex-1">
              {t.title && <p className="text-sm font-bold text-navy-900">{t.title}</p>}
              <p className="text-sm text-slate-600">{t.message}</p>
            </div>
            <button onClick={() => dismissToast(t.id)} className="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600" aria-label="Dismiss">
              <X className="size-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
