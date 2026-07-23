import { useLocation } from 'react-router-dom'
import { GraduationCap, Mic, X } from 'lucide-react'
import { useApp } from '../store/AppState'
import { guideForPath } from '../data/tabGuides'

/**
 * Learn & Present callout, rendered at the top of every routed page when Learn
 * mode is on. Two parts: "What this tab is" (learning) and "Say this" (a
 * presenter cue for the demo). Toggle it from the top bar.
 */
export function TabGuide() {
  const { learnMode, toggleLearnMode } = useApp()
  const { pathname } = useLocation()
  if (!learnMode) return null
  const guide = guideForPath(pathname)
  if (!guide) return null

  return (
    <div className="mb-5 overflow-hidden rounded-xl border border-accent/30 bg-accent/[0.06] animate-fade-in">
      <div className="flex items-center justify-between gap-3 border-b border-accent/20 px-4 py-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-accent-soft">
          <GraduationCap className="h-4 w-4" />
          Learn &amp; Present · {guide.title}
        </div>
        <button
          onClick={toggleLearnMode}
          title="Turn off Learn mode"
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-400 hover:bg-navy-800 hover:text-slate-200"
        >
          <X className="h-3.5 w-3.5" /> Hide
        </button>
      </div>
      <div className="grid gap-3 p-4 md:grid-cols-2">
        <div>
          <div className="stat-label mb-1">What this tab is</div>
          <p className="text-xs leading-relaxed text-slate-300">{guide.learn}</p>
        </div>
        <div className="rounded-lg border border-navy-700 bg-navy-850/60 p-3">
          <div className="mb-1 flex items-center gap-1.5 stat-label text-accent-soft">
            <Mic className="h-3.5 w-3.5" /> Say this in the demo
          </div>
          <p className="text-sm italic leading-relaxed text-slate-200">“{guide.present}”</p>
        </div>
      </div>
    </div>
  )
}
