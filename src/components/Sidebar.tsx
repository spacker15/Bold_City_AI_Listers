import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ShieldHalf, Presentation, ChevronDown, LayoutGrid } from 'lucide-react'
import { AGENT_FLEET_ITEM, MORE_ITEMS } from './nav'
import type { NavItem } from './nav'
import { fleetSummary } from '../data/agents'
import { PROJECT_TITLE, LOGO_SRC, TEAM_NAME, TEAM_LOGO_SRC, ANNIVERSARY_LABEL, SHOW_ANNIVERSARY } from '../data/branding'

function NavRow({ item, onNavigate, indent = false }: { item: NavItem; onNavigate?: () => void; indent?: boolean }) {
  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) => `nav-link ${indent ? 'pl-4' : ''} ${isActive ? 'nav-link-active' : ''}`}
    >
      <item.icon className="h-4 w-4 shrink-0" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge && (
        <span className={`h-1.5 w-1.5 rounded-full ${item.badge === 'critical' ? 'bg-status-critical' : 'bg-status-warning'}`} />
      )}
    </NavLink>
  )
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const fleet = fleetSummary()
  const { pathname } = useLocation()
  const inDropdown = MORE_ITEMS.some((i) => pathname === i.to || pathname.startsWith(i.to + '/'))
  // Collapsed on Agent Fleet; auto-open when a dropdown route is active so the active item is visible.
  const [open, setOpen] = useState(inDropdown)
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-navy-700 bg-navy-900/80">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-navy-700 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-accent/20 ring-1 ring-inset ring-accent/40">
          {LOGO_SRC ? (
            <img src={LOGO_SRC} alt="Team logo" className="h-full w-full object-contain" />
          ) : (
            <ShieldHalf className="h-5 w-5 text-accent-soft" />
          )}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold leading-tight text-white">{PROJECT_TITLE}</div>
          <div className="truncate text-[10px] leading-tight text-slate-400">
            {SHOW_ANNIVERSARY && <span className="text-accent-soft">{ANNIVERSARY_LABEL} · </span>}Team {TEAM_NAME}
          </div>
        </div>
      </div>

      {/* Nav — two entries: Agent Fleet (default) + a dropdown with the rest */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <NavRow item={AGENT_FLEET_ITEM} onNavigate={onNavigate} />

        {/* Dropdown */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={`nav-link w-full ${inDropdown ? 'text-accent-soft' : ''}`}
        >
          <LayoutGrid className="h-4 w-4 shrink-0" />
          <span className="flex-1 truncate text-left">All Views</span>
          {inDropdown && !open && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="space-y-0.5 border-l border-navy-700 pl-1.5 animate-fade-in">
            {MORE_ITEMS.map((item) => (
              <NavRow key={item.to} item={item} onNavigate={onNavigate} indent />
            ))}
          </div>
        )}
      </nav>

      {/* Fleet mini-status + presentation link */}
      <div className="border-t border-navy-700 p-3">
        {TEAM_LOGO_SRC && (
          <div className="mb-3">
            <div className="stat-label mb-1.5 px-1">Team</div>
            <div className="rounded-lg bg-white/95 p-2 ring-1 ring-inset ring-navy-600">
              <img src={TEAM_LOGO_SRC} alt={`${TEAM_NAME} logo`} className="mx-auto h-auto w-full max-w-[190px] object-contain" />
            </div>
          </div>
        )}
        <div className="mb-2 flex items-center justify-between rounded-lg bg-navy-850 px-3 py-2">
          <span className="stat-label">AI Fleet</span>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="text-status-normal">{fleet.normal}</span>
            <span className="text-status-warning">{fleet.warning}</span>
            <span className="text-status-critical">{fleet.critical}</span>
          </div>
        </div>
        <NavLink to="/present" onClick={onNavigate} className="btn-ghost w-full text-xs">
          <Presentation className="h-4 w-4" />
          Presentation Mode
        </NavLink>
      </div>
    </aside>
  )
}
