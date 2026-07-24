import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
import type { Status, Severity } from '../data/types'
import { statusBg, statusColor, statusDot } from '../lib/format'

// ---- Info tooltip ----------------------------------------------------------
export function InfoTip({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`group relative inline-flex align-middle ${className}`}>
      <button
        type="button"
        aria-label="More information"
        className="text-slate-500 transition-colors hover:text-slate-200 focus:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-50 mt-2 w-72 rounded-lg border border-navy-600 bg-navy-850 px-3 py-2 text-[11px] leading-relaxed text-slate-200 opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {text}
      </span>
    </span>
  )
}

// ---- Status / severity badge ----------------------------------------------
export function StatusBadge({
  status,
  label,
  className = '',
}: {
  status: Status | Severity
  label?: string
  className?: string
}) {
  const text = label ?? status
  return (
    <span className={`pill ${statusBg(status)} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${statusDot(status)}`} />
      <span className="capitalize">{text}</span>
    </span>
  )
}

export function Dot({ status, pulse = false }: { status: Status | Severity; pulse?: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      {pulse && (
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${statusDot(status)}`} />
      )}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${statusDot(status)}`} />
    </span>
  )
}

// ---- Card ------------------------------------------------------------------
export function Card({
  children,
  className = '',
  hover = false,
  anchor,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
  /** Marks this card as a guided-presentation spotlight target (data-present). */
  anchor?: string
}) {
  return (
    <div data-present={anchor} className={`card ${hover ? 'card-hover' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function CardHeader({
  title,
  subtitle,
  icon,
  action,
}: {
  title: ReactNode
  subtitle?: ReactNode
  icon?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-navy-700 px-5 py-4">
      <div className="flex items-start gap-3">
        {icon && <div className="mt-0.5 text-accent-soft">{icon}</div>}
        <div>
          <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

// ---- Section heading -------------------------------------------------------
export function SectionHeading({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow?: string
  title: string
  description?: string
  right?: ReactNode
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="stat-label mb-1 text-accent-soft">{eyebrow}</div>}
        <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
        {description && <p className="mt-1 max-w-3xl text-sm text-slate-400">{description}</p>}
      </div>
      {right}
    </div>
  )
}

// ---- Metric tile -----------------------------------------------------------
export function Metric({
  label,
  value,
  sub,
  status,
  icon,
}: {
  label: string
  value: ReactNode
  sub?: ReactNode
  status?: Status
  icon?: ReactNode
}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <span className="stat-label">{label}</span>
        {icon && <span className="text-slate-500">{icon}</span>}
      </div>
      <span className={`mt-1.5 text-2xl font-bold ${status ? statusColor(status) : 'text-white'}`}>{value}</span>
      {sub && <span className="mt-0.5 text-xs text-slate-400">{sub}</span>}
    </div>
  )
}

// ---- Horizontal score bar --------------------------------------------------
export function ScoreBar({
  value,
  max = 100,
  status,
  className = '',
}: {
  value: number
  max?: number
  status: Status | Severity
  className?: string
}) {
  const pct = Math.max(2, Math.min(100, (value / max) * 100))
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-navy-700 ${className}`}>
      <div className={`h-full rounded-full ${statusDot(status)}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

// ---- Radial gauge ----------------------------------------------------------
export function Gauge({
  value,
  size = 132,
  label,
  invert = false,
}: {
  value: number
  size?: number
  label?: string
  invert?: boolean // when true, higher value = worse (risk); pick color accordingly
}) {
  const r = (size - 16) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(100, value))
  const dash = (pct / 100) * c
  const good = invert ? value < 30 : value >= 85
  const mid = invert ? value < 60 : value >= 70
  const color = good ? '#22c55e' : mid ? '#f59e0b' : '#ef4444'
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#1f2a44" strokeWidth={9} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-white">{Math.round(value)}</span>
        {label && <span className="stat-label mt-0.5">{label}</span>}
      </div>
    </div>
  )
}

// ---- Confidence chip -------------------------------------------------------
export function Confidence({ value }: { value: number }) {
  const status: Status = value >= 85 ? 'normal' : value >= 65 ? 'warning' : 'high'
  return (
    <span className={`pill ${statusBg(status)}`}>
      {value}% confidence
    </span>
  )
}

// ---- Empty / locked state --------------------------------------------------
export function Locked({ hint }: { hint: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-navy-700 bg-navy-850/50 px-6 py-10 text-center">
      <p className="text-sm text-slate-400">{hint}</p>
    </div>
  )
}

export function KeyVal({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 py-1.5">
      <dt className="stat-label">{k}</dt>
      <dd className="text-sm text-slate-200">{v}</dd>
    </div>
  )
}
