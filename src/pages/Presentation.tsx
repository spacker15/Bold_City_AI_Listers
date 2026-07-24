import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ShieldHalf, ChevronLeft, ChevronRight, X, Maximize2, Minimize2,
  AlertTriangle, Bot, Crosshair, UserCheck, TrendingUp, ShieldCheck, Zap, Ticket, FileText, Map,
} from 'lucide-react'
import { PROJECT_TITLE, PROJECT_TAGLINE, TEAM_NAME, TEAM_LOGO_SRC, ANNIVERSARY_FULL, ANNIVERSARY_PROTOTYPE, SHOW_ANNIVERSARY } from '../data/branding'

interface Slide {
  n: string
  title: string
  icon: typeof Zap
  points: string[]
  accent: string
  stat?: { value: string; label: string }
  note?: string
  closing?: boolean
  opening?: boolean
}

const SLIDES: Slide[] = [
  {
    n: '01', title: 'Sentinel AI', icon: ShieldHalf, accent: 'text-accent-soft', opening: true,
    points: [
      'Bold City AI-Listers presents Sentinel AI, an enterprise AI runtime security and operational resilience prototype created for the 10th Anniversary Global Hackathon.',
    ],
  },
  {
    n: '02', title: 'The Problem', icon: Zap, accent: 'text-accent-soft',
    points: [
      'Enterprises now run technology environments AND fleets of autonomous AI agents.',
      'When an agent behaves unexpectedly, leaders must answer at once: what does it mean for the business, and what should happen next?',
      'Today that lives across a dozen tools and takes ~45 minutes just to triage.',
    ],
    stat: { value: '45 min', label: 'to triage a major incident today' },
  },
  {
    n: '03', title: 'The Incident', icon: AlertTriangle, accent: 'text-status-critical',
    points: [
      'A Client Reporting AI agent ingests a client document — and hidden inside it is a prompt injection that hijacks the agent’s goal.',
      'The agent exports a file of 12,400 client records and tries to upload it to a server hosted in the Cayman Islands.',
      'That host routes onward to a sanctioned country. The agent was doing its job until a document told it otherwise.',
    ],
    stat: { value: 'SEV1', label: 'Client data exfiltration attempt' },
  },
  {
    n: '04', title: 'Rogue-Agent Behavior', icon: Bot, accent: 'text-status-high',
    points: [
      'This agent’s baseline is internal-only — zero external egress, zero file uploads.',
      'Hijacked, it staged 12,400 client records and invoked an external upload tool that isn’t in its approved set.',
      'Sentinel catches the intent, the destination, and the payload together — a hijacked agent attempting a sanctions-violating data transfer.',
    ],
    stat: { value: '12,400', label: 'client records staged for transfer' },
  },
  {
    n: '05', title: 'Business Impact', icon: TrendingUp, accent: 'text-status-warning',
    points: [
      '“A blocked upload” is not the story. The story is what it means to the business.',
      'A sanctions / export-control violation, a cross-border data-sovereignty breach, 12,400 clients’ confidential data at risk, and mandatory regulatory reporting.',
      'Regulatory, privacy, cyber, client, and reputational exposure — on a critical, client-confidential service.',
    ],
    stat: { value: '12,400', label: 'clients’ data at risk · critical service' },
  },
  {
    n: '06', title: 'Business-Aware Risk Score', icon: ShieldCheck, accent: 'text-status-critical',
    points: [
      'Inherent risk + runtime threat + business exposure, reduced by control effectiveness → residual enterprise risk.',
      'Confirmed critical runtime behavior on a critical business service cannot fall below High just because controls exist.',
      'Every score shows its components, evidence, confidence, business consequence, and recommended action.',
    ],
    stat: { value: '88 · Critical', label: 'residual enterprise risk (illustrative)' },
    note: 'Aligned with AI system risk-scoring principles. Prototype thresholds and weightings are illustrative and require calibration to enterprise risk appetite and governance standards before production use. No certification, regulatory approval, or third-party methodology is claimed.',
  },
  {
    n: '07', title: 'Response & Human Approval', icon: UserCheck, accent: 'text-status-normal',
    points: [
      'An out-of-band control plane runs Detect → Correlate → Assess → Decide → Contain → Recover — enforcing via identity, gateway, and network policy, never the agent’s own runtime.',
      'Reversible actions (block egress, revoke tokens, quarantine) run automatically; the session kill fires under break-glass with human confirmation.',
      'The egress is blocked at the perimeter — no data leaves the bank — and every decision is written to an immutable audit trail.',
    ],
    stat: { value: 'No data left', label: 'blocked out-of-band at the perimeter' },
  },
  {
    n: '08', title: 'Ticket Creation', icon: Ticket, accent: 'text-accent-soft',
    points: [
      'Sentinel opens a security incident in the enterprise system of record the moment the egress is blocked.',
      'The injected document, packet trace, evidence, recommendations, approvals, and report links are attached automatically — then it closes on recovery.',
      'One vendor-agnostic connector: ServiceNow, Jira, or PagerDuty, without rebuilding the workflow.',
    ],
    stat: { value: 'INC-4102', label: 'auto-opened in the ITSM connector' },
  },
  {
    n: '09', title: 'Automated Reporting', icon: FileText, accent: 'text-accent-soft',
    points: [
      'One evidence set generates six audience-specific reports: Technical, Executive, Board, Regulator-ready draft, Client, and Lessons Learned.',
      'Sensitive reports require human approval before release; export to PDF, HTML, Markdown, or JSON.',
      'Reports are triggered by the incident lifecycle and linked back to the ticket.',
    ],
    stat: { value: '6 reports', label: 'one evidence set · audience-specific' },
  },
  {
    n: '10', title: 'Roadmap & Close', icon: Map, accent: 'text-status-normal',
    points: [
      'Prototype today: incident intelligence, runtime security, business impact, risk scoring, response, reports, ticketing.',
      'Next: live connectors & SIEM/SOAR, AI governance & inventory, predictive runtime intelligence, enterprise resilience.',
      'Sentinel AI translates technical AI-agent behavior into business meaning — and helps leaders decide what should happen next.',
    ],
    stat: { value: '5 phases', label: 'prototype → enterprise resilience' },
  },
  {
    n: '★', title: 'Thank You', icon: ShieldCheck, accent: 'text-accent-soft', closing: true,
    points: [
      'Sentinel AI does not just identify unsafe AI behavior. It explains what that behavior means to the business and helps technical leaders decide what should happen next.',
    ],
  },
]

const NUM_SLIDES = SLIDES.filter((s) => !s.closing).length

export default function Presentation() {
  const [i, setI] = useState(0)
  const [fs, setFs] = useState(false)
  const navigate = useNavigate()
  const slide = SLIDES[i]

  const next = useCallback(() => setI((v) => Math.min(SLIDES.length - 1, v + 1)), [])
  const prev = useCallback(() => setI((v) => Math.max(0, v - 1)), [])

  const toggleFs = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().then(() => setFs(true)).catch(() => {})
    } else {
      document.exitFullscreen?.().then(() => setFs(false)).catch(() => {})
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'Escape' && !document.fullscreenElement) navigate('/agents')
      else if (e.key.toLowerCase() === 'f') toggleFs()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, navigate, toggleFs])

  const Icon = slide.icon

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-navy-900">
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ background: 'radial-gradient(900px 500px at 75% 0%, rgba(59,130,246,0.12), transparent 60%)' }} />

      {/* top bar */}
      <div className="relative flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 ring-1 ring-inset ring-accent/40">
            <ShieldHalf className="h-4 w-4 text-accent-soft" />
          </div>
          <div className="text-sm font-bold text-white">{PROJECT_TITLE}</div>
          <span className="hidden text-xs text-slate-500 sm:inline">· {PROJECT_TAGLINE}</span>
          {SHOW_ANNIVERSARY && (
            <span className="ml-1 hidden rounded-md bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent-soft ring-1 ring-inset ring-accent/30 md:inline">
              {ANNIVERSARY_FULL} · Team {TEAM_NAME}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {TEAM_LOGO_SRC && (
            <div className="mr-1 hidden rounded-md bg-white/95 p-1 ring-1 ring-inset ring-navy-600 sm:block">
              <img src={TEAM_LOGO_SRC} alt={`${TEAM_NAME} logo`} className="h-8 w-auto object-contain" />
            </div>
          )}
          <button onClick={toggleFs} className="btn-ghost !py-1.5 text-xs">
            {fs ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />} {fs ? 'Exit full screen' : 'Full screen'}
          </button>
          <button onClick={() => navigate('/agents')} className="btn-ghost !py-1.5 text-xs"><X className="h-3.5 w-3.5" /> Exit</button>
        </div>
      </div>

      {/* slide */}
      <div className="relative flex flex-1 items-center justify-center px-6">
        {slide.closing || slide.opening ? (
          <div key={slide.n} className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {TEAM_LOGO_SRC && (
              <div className="rounded-2xl bg-white/95 p-4 shadow-glow ring-1 ring-inset ring-navy-600">
                <img src={TEAM_LOGO_SRC} alt={`${TEAM_NAME} logo`} className="h-auto w-full max-w-[320px] object-contain" />
              </div>
            )}
            <h1 className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl">{PROJECT_TITLE}</h1>
            <p className="mt-2 text-sm text-slate-400">{PROJECT_TAGLINE}</p>
            {slide.opening && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold-soft">
                Enterprise AI Runtime Security &amp; Operational Resilience
              </p>
            )}
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-200">{slide.points[0]}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="rounded-md bg-accent/15 px-3 py-1.5 font-semibold text-accent-soft ring-1 ring-inset ring-accent/30">Team {TEAM_NAME}</span>
              {SHOW_ANNIVERSARY && (
                <span className="rounded-md bg-gold/15 px-3 py-1.5 font-semibold text-gold-soft ring-1 ring-inset ring-gold/30">{ANNIVERSARY_PROTOTYPE}</span>
              )}
            </div>
          </div>
        ) : (
          <div key={slide.n} className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-slate-500">{slide.n} / {NUM_SLIDES}</span>
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 ring-1 ring-inset ring-navy-700 ${slide.accent}`}>
                <Icon className="h-5 w-5" />
              </span>
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">{slide.title}</h1>
            <ul className="mt-7 space-y-4">
              {slide.points.map((p, idx) => (
                <li key={idx} className="flex gap-3 text-lg leading-relaxed text-slate-200">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${slide.accent.replace('text-', 'bg-')}`} />
                  {p}
                </li>
              ))}
            </ul>
            {slide.stat && (
              <div className="mt-9 inline-flex items-baseline gap-3 rounded-xl border border-navy-700 bg-navy-800/70 px-5 py-3">
                <span className={`text-3xl font-bold ${slide.accent}`}>{slide.stat.value}</span>
                <span className="text-sm text-slate-400">{slide.stat.label}</span>
              </div>
            )}
            {slide.note && (
              <p className="mt-6 max-w-3xl text-xs leading-relaxed text-slate-500">{slide.note}</p>
            )}
          </div>
        )}
      </div>

      {/* controls */}
      <div className="relative flex items-center justify-between px-6 py-5">
        <button onClick={prev} disabled={i === 0} className="btn-ghost disabled:opacity-30"><ChevronLeft className="h-4 w-4" /> Prev</button>
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-7 bg-accent' : 'w-1.5 bg-navy-600 hover:bg-navy-600'}`}
            />
          ))}
        </div>
        <button onClick={next} disabled={i === SLIDES.length - 1} className="btn-primary disabled:opacity-30">Next <ChevronRight className="h-4 w-4" /></button>
      </div>

      <div className="relative pb-3 text-center text-[11px] text-slate-600">
        Use ← → or space to navigate · F for full screen · Esc to exit · Synthetic data only
      </div>
    </div>
  )
}
