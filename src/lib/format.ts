import type { Status, Severity } from '../data/types'

export function statusColor(status: Status | Severity): string {
  switch (status) {
    case 'normal':
    case 'info':
    case 'low':
      return 'text-status-normal'
    case 'warning':
    case 'medium':
      return 'text-status-warning'
    case 'high':
      return 'text-status-high'
    case 'critical':
      return 'text-status-critical'
    default:
      return 'text-slate-300'
  }
}

export function statusBg(status: Status | Severity): string {
  switch (status) {
    case 'normal':
    case 'info':
    case 'low':
      return 'bg-status-normal/15 text-status-normal ring-1 ring-inset ring-status-normal/30'
    case 'warning':
    case 'medium':
      return 'bg-status-warning/15 text-status-warning ring-1 ring-inset ring-status-warning/30'
    case 'high':
      return 'bg-status-high/15 text-status-high ring-1 ring-inset ring-status-high/30'
    case 'critical':
      return 'bg-status-critical/15 text-status-critical ring-1 ring-inset ring-status-critical/30'
    default:
      return 'bg-navy-700 text-slate-300'
  }
}

export function statusDot(status: Status | Severity): string {
  switch (status) {
    case 'normal':
    case 'info':
    case 'low':
      return 'bg-status-normal'
    case 'warning':
    case 'medium':
      return 'bg-status-warning'
    case 'high':
      return 'bg-status-high'
    case 'critical':
      return 'bg-status-critical'
    default:
      return 'bg-slate-500'
  }
}

/** Hex values for charts (Recharts can't read Tailwind classes). */
export const STATUS_HEX: Record<string, string> = {
  normal: '#22c55e',
  info: '#3b82f6',
  low: '#22c55e',
  warning: '#f59e0b',
  medium: '#f59e0b',
  high: '#fb923c',
  critical: '#ef4444',
}

export function riskLevel(score: number): { label: string; status: Status } {
  if (score >= 80) return { label: 'Critical', status: 'critical' }
  if (score >= 60) return { label: 'High', status: 'high' }
  if (score >= 30) return { label: 'Warning', status: 'warning' }
  return { label: 'Normal', status: 'normal' }
}

/** Health scores are "higher = better"; map to a status band. */
export function healthStatus(score: number): Status {
  if (score >= 85) return 'normal'
  if (score >= 70) return 'warning'
  if (score >= 50) return 'high'
  return 'critical'
}

export function titleCase(s: string): string {
  return s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}
