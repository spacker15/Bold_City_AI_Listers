import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu, X, Circle, PartyPopper, GraduationCap } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { DemoBar } from './DemoBar'
import { TabGuide } from './TabGuide'
import { PresentationOverlay } from './PresentationOverlay'
import { Dot } from './ui'
import { fleetSummary } from '../data/agents'
import { getScenario } from '../data/scenarios'
import { useApp } from '../store/AppState'
import { ANNIVERSARY_PROTOTYPE, SHOW_ANNIVERSARY } from '../data/branding'

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scenario, learnMode, toggleLearnMode } = useApp()
  const sc = getScenario(scenario)

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top status ribbon */}
        <header className="flex items-center justify-between gap-3 border-b border-navy-700 bg-navy-900/70 px-4 py-2.5 lg:px-5">
          <div className="flex items-center gap-3">
            <button className="btn-ghost px-2 lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              <Dot status={sc.status} pulse />
              <span className="text-sm font-semibold text-white">{sc.badge} · {sc.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={toggleLearnMode}
              title="Toggle Learn &amp; Present notes on each tab"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-semibold ring-1 ring-inset transition-colors ${
                learnMode
                  ? 'bg-accent/20 text-accent-soft ring-accent/40'
                  : 'bg-navy-800 text-slate-300 ring-navy-700 hover:bg-navy-750'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" /> Learn{learnMode ? ' · on' : ''}
            </button>
            <div className="hidden items-center gap-1.5 text-slate-400 md:flex">
              <Circle className="h-2 w-2 fill-status-normal text-status-normal" />
              Guardian: monitoring {fleetSummary().total} agents
            </div>
            {SHOW_ANNIVERSARY && (
              <span className="hidden items-center gap-1.5 rounded-md bg-gold/15 px-2.5 py-1 font-semibold text-gold-soft ring-1 ring-inset ring-gold/30 sm:inline-flex">
                <PartyPopper className="h-3.5 w-3.5" /> {ANNIVERSARY_PROTOTYPE}
              </span>
            )}
            <span className="rounded-md bg-navy-800 px-2.5 py-1 font-mono text-slate-300 ring-1 ring-inset ring-navy-700">
              Prototype · Synthetic Data
            </span>
          </div>
        </header>

        <DemoBar />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1400px] px-4 py-6 lg:px-8">
            <TabGuide />
            <Outlet />
          </div>
        </main>
      </div>

      {/* Close btn for mobile drawer accessibility */}
      {mobileOpen && (
        <button className="fixed right-4 top-3 z-50 text-slate-300 lg:hidden" onClick={() => setMobileOpen(false)}>
          <X className="h-5 w-5" />
        </button>
      )}

      {/* Guided presentation spotlight overlay (renders only while a tour runs) */}
      <PresentationOverlay />
    </div>
  )
}
