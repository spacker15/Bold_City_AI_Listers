import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Play, Pause, X } from 'lucide-react'
import { useApp } from '../store/AppState'
import { TOUR, TOUR_LENGTH, DEFAULT_STOP_MS } from '../data/presentationTour'

const PAD = 8 // px padding around the spotlit region

function rectsEqual(a: DOMRect | null, b: DOMRect): boolean {
  return (
    !!a &&
    Math.abs(a.top - b.top) < 0.5 &&
    Math.abs(a.left - b.left) < 0.5 &&
    Math.abs(a.width - b.width) < 0.5 &&
    Math.abs(a.height - b.height) < 0.5
  )
}

/**
 * Guided-presentation spotlight overlay. Mounted once in Layout; renders nothing
 * unless a tour is running. On each stop it navigates to the stop's route, sets
 * the scenario step so gated content is revealed, then continuously tracks the
 * target region (marked data-present="…") with a rAF loop — absorbing the async
 * route-mount race and any later reflow, and following the page as it scrolls.
 */
export function PresentationOverlay() {
  const {
    presentation, presentStop, presentPlaying,
    nextStop, prevStop, exitPresentation, togglePresentPlay, setStep,
  } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const pathRef = useRef(location.pathname)
  pathRef.current = location.pathname

  const [rect, setRect] = useState<DOMRect | null>(null)

  // Navigate + set step + track the target for the active stop.
  useEffect(() => {
    if (!presentation) return
    const stop = TOUR[presentStop]
    if (!stop) return
    if (stop.route !== pathRef.current) navigate(stop.route)
    if (stop.scenarioStep != null) setStep(stop.scenarioStep)
    setRect(null)

    let scrolled = false
    let raf = 0
    const tick = () => {
      const el = stop.target
        ? document.querySelector<HTMLElement>(`[data-present="${stop.target}"]`)
        : null
      if (el) {
        if (!scrolled) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          scrolled = true
        }
        const r = el.getBoundingClientRect()
        setRect((prev) => (rectsEqual(prev, r) ? prev : r))
      } else {
        setRect(null)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [presentation, presentStop, navigate, setStep])

  // Autoplay: dwell on each stop, then advance; stop at the end.
  useEffect(() => {
    if (!presentation || !presentPlaying) return
    if (presentStop >= TOUR_LENGTH - 1) {
      togglePresentPlay()
      return
    }
    const ms = TOUR[presentStop]?.autoAdvanceMs ?? DEFAULT_STOP_MS
    const t = window.setTimeout(nextStop, ms)
    return () => window.clearTimeout(t)
  }, [presentation, presentPlaying, presentStop, nextStop, togglePresentPlay])

  // Keyboard controls.
  useEffect(() => {
    if (!presentation) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault()
        nextStop()
      } else if (e.key === 'ArrowLeft') {
        prevStop()
      } else if (e.key === 'Escape') {
        exitPresentation()
      } else if (e.key === 'p' || e.key === 'P') {
        togglePresentPlay()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [presentation, nextStop, prevStop, exitPresentation, togglePresentPlay])

  if (!presentation) return null
  const stop = TOUR[presentStop]
  if (!stop) return null

  const smallScreen = typeof window !== 'undefined' && window.innerWidth < 640
  const showSpotlight = !!rect && !smallScreen

  return (
    <>
      {/* Click catcher — blocks the page; also dims when no spotlight is shown. */}
      <div className={`fixed inset-0 z-[90] ${showSpotlight ? '' : 'bg-navy-950/70'}`} />

      {/* Spotlight box: dims everything else via a huge box-shadow spread and
          rings the target. The animated pulse lives on a child so it doesn't
          clobber the mask box-shadow. */}
      {showSpotlight && rect && (
        <div
          className="pointer-events-none fixed z-[91] rounded-xl"
          style={{
            top: rect.top - PAD,
            left: rect.left - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
            boxShadow:
              '0 0 0 9999px rgba(8,12,24,0.72), 0 0 0 2px rgba(59,130,246,0.9), 0 0 26px 4px rgba(59,130,246,0.35)',
          }}
        >
          <div className="absolute inset-0 rounded-xl animate-pulse-ring" />
        </div>
      )}

      {/* HUD */}
      <div className="pointer-events-auto fixed bottom-6 left-1/2 z-[95] w-[min(680px,92vw)] -translate-x-1/2 rounded-2xl border border-navy-600 bg-navy-850/95 p-4 shadow-card ring-1 ring-inset ring-accent/20 backdrop-blur animate-fade-in">
        <div className="mb-2 flex items-center gap-3">
          <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Stop {presentStop + 1} / {TOUR_LENGTH}
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-navy-700">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${((presentStop + 1) / TOUR_LENGTH) * 100}%` }}
            />
          </div>
        </div>
        <h3 className="text-sm font-semibold text-white">{stop.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">{stop.narration}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="hidden text-[11px] text-slate-500 sm:inline">
            ← / → · space · P play/pause · Esc exit
          </span>
          <div className="flex items-center gap-1.5">
            <button onClick={prevStop} disabled={presentStop === 0} className="btn-ghost px-2.5" title="Back">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={togglePresentPlay} className="btn-ghost px-2.5" title={presentPlaying ? 'Pause' : 'Play'}>
              {presentPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button onClick={nextStop} disabled={presentStop === TOUR_LENGTH - 1} className="btn-ghost px-2.5" title="Next">
              <ChevronRight className="h-4 w-4" />
            </button>
            <button onClick={exitPresentation} className="btn-ghost px-2.5 text-slate-300" title="Exit presentation">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
