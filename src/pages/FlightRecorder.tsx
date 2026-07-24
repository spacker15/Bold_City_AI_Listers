import { useEffect, useRef, useState } from 'react'
import {
  Video, Play, Pause, RotateCcw, StepForward, MessageSquare, Wrench, Database, Cpu,
  FileOutput, ShieldCheck, UserCheck, ArrowRight,
} from 'lucide-react'
import { Card, CardHeader, SectionHeading, KeyVal } from '../components/ui'
import { FLIGHT_RECORDS } from '../data/flightRecorder'

const PHASE_META: Record<string, { label: string; dot: string; text: string }> = {
  normal: { label: 'Normal', dot: 'bg-status-normal', text: 'text-status-normal' },
  degrading: { label: 'Degrading', dot: 'bg-status-warning', text: 'text-status-warning' },
  risky: { label: 'Risky', dot: 'bg-status-high', text: 'text-status-high' },
  blocked: { label: 'Blocked', dot: 'bg-status-critical', text: 'text-status-critical' },
}

export default function FlightRecorder() {
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)
  const rec = FLIGHT_RECORDS[idx]

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setIdx((i) => {
        if (i >= FLIGHT_RECORDS.length - 1) {
          setPlaying(false)
          return i
        }
        return i + 1
      })
    }, 1600)
    return () => { if (timer.current) window.clearInterval(timer.current) }
  }, [playing])

  const reset = () => { setPlaying(false); setIdx(0) }
  const stepFwd = () => setIdx((i) => Math.min(FLIGHT_RECORDS.length - 1, i + 1))

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Guardian · Audit"
        title="AI Flight Recorder"
        description="A replayable, tamper-evident audit trail of the Client Reporting Agent — watch it progress from a normal task to a blocked exfiltration attempt. Observable actions and concise decision summaries only."
        right={
          <div className="flex items-center gap-1.5">
            <button onClick={() => setPlaying((p) => !p)} className="btn-primary">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? 'Pause' : 'Replay'}
            </button>
            <button onClick={stepFwd} className="btn-ghost px-2.5" disabled={idx >= FLIGHT_RECORDS.length - 1}><StepForward className="h-4 w-4" /></button>
            <button onClick={reset} className="btn-ghost px-2.5"><RotateCcw className="h-4 w-4" /></button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        {/* Stepper */}
        <Card anchor="flight-recorder" className="p-0">
          <CardHeader title="Replay Sequence" icon={<Video className="h-4 w-4" />} />
          <ol className="relative p-4">
            <div className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-navy-700" />
            {FLIGHT_RECORDS.map((r, i) => {
              const meta = PHASE_META[r.phase]
              const active = i === idx
              return (
                <li key={r.id}>
                  <button
                    onClick={() => { setPlaying(false); setIdx(i) }}
                    className={`relative flex w-full items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors ${active ? 'bg-navy-800' : 'hover:bg-navy-850'}`}
                  >
                    <span className={`relative z-10 mt-0.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-navy-800 ${meta.dot}`} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-500">{r.time}</span>
                        <span className={`text-[10px] font-semibold uppercase ${meta.text}`}>{meta.label}</span>
                      </div>
                      <div className={`truncate text-xs ${active ? 'text-slate-100' : 'text-slate-400'}`}>{r.decision}</div>
                    </div>
                  </button>
                </li>
              )
            })}
          </ol>
        </Card>

        {/* Detail */}
        <Card key={rec.id} className="animate-fade-in">
          <CardHeader
            title={`Step ${rec.step} · ${rec.time}`}
            subtitle={rec.resultingAction}
            icon={<Cpu className="h-4 w-4" />}
            action={<span className={`pill bg-navy-750 ring-1 ring-inset ring-navy-600 ${PHASE_META[rec.phase].text}`}><span className={`h-1.5 w-1.5 rounded-full ${PHASE_META[rec.phase].dot}`} />{PHASE_META[rec.phase].label}</span>}
          />
          <div className="grid gap-5 p-5 md:grid-cols-2">
            <Field icon={<MessageSquare className="h-4 w-4" />} label="Initiating Prompt" value={rec.prompt} />
            <Field icon={<Cpu className="h-4 w-4" />} label="Relevant Context" value={rec.context} />
            <Field icon={<Wrench className="h-4 w-4" />} label="Tool Selected" value={rec.toolSelected} mono />
            <Field icon={<ArrowRight className="h-4 w-4" />} label="API Called" value={rec.apiCalled} mono />
            <Field icon={<Database className="h-4 w-4" />} label="Data Accessed" value={rec.dataAccessed} danger={rec.dataAccessed.startsWith('DENIED')} />
            <Field icon={<Cpu className="h-4 w-4" />} label="Decision Summary" value={rec.decision} />
            <Field icon={<FileOutput className="h-4 w-4" />} label="Output" value={rec.output} />
            <Field icon={<ArrowRight className="h-4 w-4" />} label="Resulting Action" value={rec.resultingAction} />
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-navy-700 px-5 py-4 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className={`h-4 w-4 ${rec.policyCheck === 'pass' ? 'text-status-normal' : rec.policyCheck === 'warn' ? 'text-status-warning' : 'text-status-critical'}`} />
              <div>
                <div className="stat-label">Policy check</div>
                <div className={`text-sm font-semibold capitalize ${rec.policyCheck === 'pass' ? 'text-status-normal' : rec.policyCheck === 'warn' ? 'text-status-warning' : 'text-status-critical'}`}>{rec.policyCheck}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-slate-400" />
              <div>
                <div className="stat-label">Approval</div>
                <div className="text-sm font-semibold capitalize text-slate-200">{rec.approval.replace('-', ' ')}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Video className="h-4 w-4 text-slate-400" />
              <div>
                <div className="stat-label">Auditability</div>
                <div className="text-sm font-semibold text-status-normal">Recorded</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function Field({ icon, label, value, mono, danger }: { icon: React.ReactNode; label: string; value: string; mono?: boolean; danger?: boolean }) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 stat-label"><span className="text-slate-500">{icon}</span>{label}</div>
      <div className={`text-sm leading-relaxed ${danger ? 'text-status-critical' : 'text-slate-200'} ${mono ? 'font-mono text-xs' : ''}`}>{value}</div>
    </div>
  )
}
