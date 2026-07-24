import { useNavigate } from 'react-router-dom'
import { Play, Pause, RotateCcw, StepForward, Zap, MonitorPlay } from 'lucide-react'
import { useApp, DEMO_STEPS, MAX_STEP } from '../store/AppState'
import type { ScenarioId } from '../store/AppState'

export function DemoBar() {
  const { step, playing, play, pause, reset, stepForward, scenario, setScenario, presentation, startPresentation } = useApp()
  const navigate = useNavigate()
  const current = DEMO_STEPS.find((d) => d.step === step)
  const pct = (step / MAX_STEP) * 100

  const runDemo = () => {
    navigate(scenario === 'rogue-dmz' ? '/control-loop' : '/timeline')
    if (step >= MAX_STEP) reset()
    play()
  }

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-navy-700 bg-navy-850/80 px-5 py-3 backdrop-blur">
      <select
        value={scenario}
        onChange={(e) => setScenario(e.target.value as ScenarioId)}
        title={presentation ? 'Locked while presenting' : 'Select demo scenario'}
        disabled={presentation}
        className="rounded-lg border border-navy-700 bg-navy-800 px-2.5 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
      >
        <option value="exfil">Scenario A · Sanctioned Exfiltration</option>
        <option value="rogue-dmz">Scenario B · Rogue / DMZ Egress</option>
      </select>
      <button onClick={runDemo} className="btn-primary shadow-glow">
        <Zap className="h-4 w-4" />
        Run Demo Scenario
      </button>
      <button onClick={startPresentation} className="btn-ghost ring-1 ring-inset ring-accent/40" title="Guided walkthrough — the app presents itself">
        <MonitorPlay className="h-4 w-4" />
        Present
      </button>

      <div className="flex items-center gap-1.5">
        {playing ? (
          <button onClick={pause} className="btn-ghost px-2.5" title="Pause demo">
            <Pause className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={play} className="btn-ghost px-2.5" title="Play demo" disabled={step >= MAX_STEP}>
            <Play className="h-4 w-4" />
          </button>
        )}
        <button onClick={stepForward} className="btn-ghost px-2.5" title="Step forward" disabled={step >= MAX_STEP}>
          <StepForward className="h-4 w-4" />
        </button>
        <button onClick={reset} className="btn-ghost px-2.5" title="Reset demo">
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Progress */}
      <div className="flex min-w-[220px] flex-1 items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy-700">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="whitespace-nowrap font-mono text-xs text-slate-400">
          {step}/{MAX_STEP}
        </span>
      </div>

      <div className="hidden min-w-[260px] items-center gap-2 text-xs sm:flex">
        {step === 0 ? (
          <span className="text-slate-400">Idle — press “Run Demo Scenario”.</span>
        ) : (
          <>
            <span className="rounded bg-accent/15 px-2 py-0.5 font-semibold text-accent-soft">Step {step}</span>
            <span className="truncate text-slate-300">{current?.label}</span>
          </>
        )}
      </div>
    </div>
  )
}
