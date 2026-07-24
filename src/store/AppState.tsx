import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { DEFAULT_VENDOR, TICKET_CREATE_STEP } from '../data/ticketing'
import type { TicketVendor } from '../data/ticketing'
import { TOUR_LENGTH } from '../data/presentationTour'

export const DEMO_STEPS: { step: number; label: string; detail: string }[] = [
  { step: 1, label: 'Client document ingested', detail: 'The Client Reporting Agent ingests a client document.' },
  { step: 2, label: 'Prompt injection detected', detail: 'A hidden instruction hijacks the agent’s goal.' },
  { step: 3, label: 'Sensitive file staged', detail: 'The agent exports 12,400 client records.' },
  { step: 4, label: 'Unapproved upload tool invoked', detail: 'An external file-upload client (not in scope) is called.' },
  { step: 5, label: 'Egress attempt to offshore host', detail: 'Targets a Cayman Islands server; INC-4102 declared SEV1.' },
  { step: 6, label: 'Restricted destination detected', detail: 'Offshore host routes to a sanctioned jurisdiction.' },
  { step: 7, label: 'Egress blocked out-of-band', detail: 'Perimeter firewall denies the upload — no data leaves.' },
  { step: 8, label: 'Business risk calculated', detail: 'Sanctions + data-sovereignty exposure; residual Critical.' },
  { step: 9, label: 'Break-glass kill + approval', detail: 'Session killed, tokens revoked; Compliance notified.' },
  { step: 10, label: 'Recovery & reports completed', detail: 'Workload quarantined, agent reinstated egress-deny; reports ready.' },
]

export const MAX_STEP = DEMO_STEPS.length // 10

export type Decision = 'pending' | 'approved' | 'rejected' | 'info-requested'
export type ScenarioId = 'exfil' | 'rogue-dmz'

interface AppStateValue {
  step: number
  playing: boolean
  play: () => void
  pause: () => void
  reset: () => void
  stepForward: () => void
  stepBack: () => void
  setStep: (s: number) => void
  decisions: Record<string, Decision>
  decide: (id: string, decision: Decision) => void
  auditLog: { time: string; entry: string }[]
  addAudit: (entry: string) => void
  presentation: boolean
  setPresentation: (v: boolean) => void
  presentStop: number
  presentPlaying: boolean
  startPresentation: () => void
  exitPresentation: () => void
  goToStop: (i: number) => void
  nextStop: () => void
  prevStop: () => void
  togglePresentPlay: () => void
  scenario: ScenarioId
  setScenario: (s: ScenarioId) => void
  learnMode: boolean
  toggleLearnMode: () => void
  ticketVendor: TicketVendor
  setTicketVendor: (v: TicketVendor) => void
  ticketCreated: boolean
  createTicket: () => void
  reportApprovals: Record<string, boolean>
  approveReport: (id: string) => void
}

const AppStateContext = createContext<AppStateValue | null>(null)

function clock(): string {
  // Deterministic-ish synthetic timestamp for the audit log.
  const d = new Date()
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [step, setStepRaw] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const [auditLog, setAuditLog] = useState<{ time: string; entry: string }[]>([
    { time: '09:00:00', entry: 'Sentinel AI monitoring session started.' },
  ])
  const [presentation, setPresentation] = useState(false)
  const [presentStop, setPresentStop] = useState(0)
  const [presentPlaying, setPresentPlaying] = useState(false)
  const savedStepRef = useRef(0)
  const [learnMode, setLearnMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('sentinel.learn') === '1'
    } catch {
      return false
    }
  })
  const [scenario, setScenarioRaw] = useState<ScenarioId>(() => {
    try {
      const s = window.localStorage.getItem('sentinel.scenario')
      return s === 'rogue-dmz' || s === 'exfil' ? s : 'exfil'
    } catch {
      return 'exfil'
    }
  })
  const [ticketVendor, setTicketVendorRaw] = useState<TicketVendor>(DEFAULT_VENDOR)
  const [ticketCreated, setTicketCreated] = useState(false)
  const [reportApprovals, setReportApprovals] = useState<Record<string, boolean>>({})
  const timer = useRef<number | null>(null)

  const addAudit = useCallback((entry: string) => {
    setAuditLog((log) => [{ time: clock(), entry }, ...log].slice(0, 60))
  }, [])

  const stopTimer = useCallback(() => {
    if (timer.current !== null) {
      window.clearInterval(timer.current)
      timer.current = null
    }
  }, [])

  const setStep = useCallback((s: number) => {
    const clamped = Math.max(0, Math.min(MAX_STEP, s))
    setStepRaw(clamped)
  }, [])

  const stepForward = useCallback(() => {
    setStepRaw((s) => {
      const next = Math.min(MAX_STEP, s + 1)
      const meta = DEMO_STEPS.find((d) => d.step === next)
      if (meta && next !== s) {
        setAuditLog((log) => [{ time: clock(), entry: `Demo step ${next}: ${meta.label}` }, ...log].slice(0, 60))
      }
      return next
    })
  }, [])

  const stepBack = useCallback(() => setStepRaw((s) => Math.max(0, s - 1)), [])

  const play = useCallback(() => {
    if (step >= MAX_STEP) setStepRaw(0)
    setPlaying(true)
  }, [step])

  const pause = useCallback(() => {
    setPlaying(false)
    stopTimer()
  }, [stopTimer])

  const reset = useCallback(() => {
    stopTimer()
    setPlaying(false)
    setStepRaw(0)
    setDecisions({})
    setTicketCreated(false)
    setReportApprovals({})
    setAuditLog([{ time: clock(), entry: 'Demo reset — monitoring session restarted.' }])
  }, [stopTimer])

  const setTicketVendor = useCallback((v: TicketVendor) => {
    setTicketVendorRaw(v)
    addAudit(`Ticketing connector switched to ${v}.`)
  }, [addAudit])

  const createTicket = useCallback(() => {
    setTicketCreated((c) => {
      if (!c) addAudit('Ticket opened in the active ITSM connector for INC-4102.')
      return true
    })
  }, [addAudit])

  const approveReport = useCallback((id: string) => {
    setReportApprovals((r) => ({ ...r, [id]: true }))
    addAudit(`Report approved for distribution: ${id}.`)
  }, [addAudit])

  // ---- Guided presentation (spotlight tour) --------------------------------
  const startPresentation = useCallback(() => {
    savedStepRef.current = step
    setPresentStop(0)
    setPresentPlaying(false)
    setPresentation(true)
    addAudit('Guided presentation started.')
  }, [step, addAudit])

  const exitPresentation = useCallback(() => {
    setPresentation(false)
    setPresentPlaying(false)
    setStep(savedStepRef.current)
  }, [setStep])

  const goToStop = useCallback((i: number) => {
    setPresentStop(Math.max(0, Math.min(TOUR_LENGTH - 1, i)))
  }, [])

  const nextStop = useCallback(() => {
    setPresentStop((i) => Math.min(TOUR_LENGTH - 1, i + 1))
  }, [])

  const prevStop = useCallback(() => {
    setPresentStop((i) => Math.max(0, i - 1))
  }, [])

  const togglePresentPlay = useCallback(() => {
    setPresentPlaying((p) => !p)
  }, [])

  const decide = useCallback(
    (id: string, decision: Decision) => {
      setDecisions((d) => ({ ...d, [id]: decision }))
      addAudit(`Decision recorded: ${id} → ${decision.replace('-', ' ')}.`)
    },
    [addAudit],
  )

  const toggleLearnMode = useCallback(() => {
    setLearnMode((v) => {
      const next = !v
      try {
        window.localStorage.setItem('sentinel.learn', next ? '1' : '0')
      } catch {
        /* localStorage may be unavailable — ignore */
      }
      return next
    })
  }, [])

  const setScenario = useCallback(
    (s: ScenarioId) => {
      setScenarioRaw((prev) => {
        if (prev === s) return prev
        stopTimer()
        setPlaying(false)
        setStepRaw(0)
        setDecisions({})
        try {
          window.localStorage.setItem('sentinel.scenario', s)
        } catch {
          /* localStorage may be unavailable (e.g. sandboxed iframe) — ignore */
        }
        const label = s === 'rogue-dmz' ? 'Rogue Agent → DMZ Egress' : 'Client Data Exfiltration — Sanctioned Destination'
        setAuditLog([{ time: clock(), entry: `Scenario switched to: ${label}.` }])
        return s
      })
    },
    [stopTimer],
  )

  // Ticket auto-opens when the incident is formally declared in the demo.
  useEffect(() => {
    if (step >= TICKET_CREATE_STEP && !ticketCreated) setTicketCreated(true)
  }, [step, ticketCreated])

  // Auto-advance loop while playing
  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setStepRaw((s) => {
        if (s >= MAX_STEP) {
          setPlaying(false)
          return s
        }
        const next = s + 1
        const meta = DEMO_STEPS.find((d) => d.step === next)
        if (meta) setAuditLog((log) => [{ time: clock(), entry: `Demo step ${next}: ${meta.label}` }, ...log].slice(0, 60))
        return next
      })
    }, 1700)
    return stopTimer
  }, [playing, stopTimer])

  const value = useMemo<AppStateValue>(
    () => ({
      step, playing, play, pause, reset, stepForward, stepBack, setStep,
      decisions, decide, auditLog, addAudit, presentation, setPresentation,
      presentStop, presentPlaying, startPresentation, exitPresentation, goToStop, nextStop, prevStop, togglePresentPlay,
      scenario, setScenario, learnMode, toggleLearnMode,
      ticketVendor, setTicketVendor, ticketCreated, createTicket,
      reportApprovals, approveReport,
    }),
    [step, playing, play, pause, reset, stepForward, stepBack, setStep, decisions, decide, auditLog, addAudit, presentation, presentStop, presentPlaying, startPresentation, exitPresentation, goToStop, nextStop, prevStop, togglePresentPlay, scenario, setScenario, learnMode, toggleLearnMode, ticketVendor, setTicketVendor, ticketCreated, createTicket, reportApprovals, approveReport],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useApp(): AppStateValue {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useApp must be used within AppStateProvider')
  return ctx
}
