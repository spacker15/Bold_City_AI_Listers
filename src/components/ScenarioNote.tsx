import { Link } from 'react-router-dom'
import { Info, ArrowRight } from 'lucide-react'
import { useApp } from '../store/AppState'

/**
 * Shown on the Incident Commander pages (Active Incident, Root Cause,
 * Dependency Graph), which are anchored to Scenario A. When the user has
 * switched to another scenario, this clarifies why these views still show the
 * exfiltration incident — removing the "ribbon says Rogue but page shows
 * Scenario A" contradiction.
 */
export function ScenarioNote() {
  const { scenario } = useApp()
  if (scenario === 'exfil') return null
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-status-warning/30 bg-status-warning/[0.06] px-4 py-2.5 text-xs text-slate-300">
      <Info className="h-4 w-4 shrink-0 text-status-warning" />
      <span>
        You’re in the <span className="font-semibold text-slate-100">Rogue / DMZ Egress</span> scenario. This Incident Commander view stays
        anchored to the <span className="font-semibold text-slate-100">Client Data Exfiltration</span> incident (Scenario A).
      </span>
      <Link to="/control-loop" className="ml-auto inline-flex items-center gap-1 font-semibold text-accent-soft hover:text-accent">
        See the rogue response <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  )
}
