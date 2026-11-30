import logo from '../assets/logo.png'
import { cn } from '../lib/utils'

/** Academy emblem + wordmark. `tone` controls the wordmark colour for light/dark grounds. */
export default function Logo({ size = 44, tone = 'dark', showText = true, className, compact }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
        <span className="absolute inset-1 rounded-full bg-gold-400/20 blur-md" />
        <img src={logo} alt="Warrior's Choice Academy emblem" className="relative size-full object-contain drop-shadow-[0_2px_6px_rgba(212,165,55,0.35)]" />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={cn('font-display font-bold tracking-wide whitespace-nowrap', compact ? 'text-[15px]' : 'text-[17px]', tone === 'light' ? 'text-white' : 'text-navy-900')}>
            WARRIOR’S CHOICE
          </span>
          <span className={cn('mt-1 font-display text-[10px] font-semibold tracking-[0.42em]', tone === 'light' ? 'text-gold-400' : 'text-gold-600')}>ACADEMY</span>
        </span>
      )}
    </span>
  )
}

export { logo as logoSrc }
