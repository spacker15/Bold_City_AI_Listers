import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText, Wrench, ShieldCheck, Scale, Landmark, MessageSquare, GraduationCap,
  Loader2, CheckCircle2, Download, Printer, FileJson, FileCode, Sparkles, Zap, Ticket, ArrowRight,
} from 'lucide-react'
import { Card, CardHeader, SectionHeading, Confidence, StatusBadge } from '../components/ui'
import { AI_MODE, generate } from '../lib/ai'
import { useApp } from '../store/AppState'
import { TICKET_CONNECTORS, ticketId } from '../data/ticketing'
import {
  REPORTS, REPORT_TRIGGERS, exportContent,
} from '../data/reports'
import type { ReportDef, ReportId, ExportFormat } from '../data/reports'

const ICONS: Record<ReportId, typeof FileText> = {
  technical: Wrench,
  executive: ShieldCheck,
  board: Landmark,
  regulator: Scale,
  client: MessageSquare,
  lessons: GraduationCap,
}

function download(name: string, text: string, mime: string) {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function exportReport(r: ReportDef, fmt: ExportFormat) {
  const { text, mime, ext } = exportContent(r, fmt)
  const base = `${r.id}-report-INC-4102`
  if (fmt === 'pdf') {
    // Mocked PDF export: open the print-ready HTML and invoke the browser print dialog.
    const w = window.open('', '_blank', 'width=820,height=1000')
    if (w) {
      w.document.write(text)
      w.document.close()
      w.focus()
      setTimeout(() => w.print(), 350)
    }
    return
  }
  download(`${base}.${ext}`, text, mime)
}

export default function Reports() {
  const { reportApprovals, approveReport, ticketVendor, ticketCreated, step, addAudit } = useApp()
  const [selected, setSelected] = useState<ReportId>('executive')
  const [generated, setGenerated] = useState<Record<string, boolean>>({ executive: true })
  const [generating, setGenerating] = useState<ReportId | null>(null)
  const connector = TICKET_CONNECTORS[ticketVendor]
  const ticketOpen = ticketCreated || step >= 5

  const report = REPORTS.find((r) => r.id === selected)!
  const isGenerated = !!generated[selected]
  const approved = !!reportApprovals[selected]
  const needsApproval = report.requiresApproval && !approved

  const runGenerate = async (id: ReportId) => {
    setSelected(id)
    if (generated[id]) return
    setGenerating(id)
    await generate(() => ({ data: null, confidence: 90, grounding: [] }), 750)
    setGenerating(null)
    setGenerated((g) => ({ ...g, [id]: true }))
    addAudit(`Report generated: ${REPORTS.find((r) => r.id === id)?.label}.`)
  }

  const generateAll = async () => {
    for (const r of REPORTS) {
      if (!generated[r.id]) {
        setGenerating(r.id)
        await generate(() => ({ data: null, confidence: 90, grounding: [] }), 260)
        setGenerated((g) => ({ ...g, [r.id]: true }))
      }
    }
    setGenerating(null)
    addAudit('All audience reports generated from the shared evidence set.')
  }

  const readyCount = REPORTS.filter((r) => generated[r.id]).length

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Automated Reporting"
        title="Incident Reports"
        description="One evidence set, many audiences. Every report is grounded in the same incident facts — the language and emphasis adapt to the reader. Reports requiring sign-off must be approved before distribution."
        right={
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-navy-800 px-2.5 py-1 font-mono text-[11px] text-slate-400 ring-1 ring-inset ring-navy-700">AI mode: {AI_MODE}</span>
            <StatusBadge status={readyCount === REPORTS.length ? 'normal' : 'warning'} label={`${readyCount}/${REPORTS.length} ready`} />
          </div>
        }
      />

      {/* Evidence + triggers band */}
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card className="border-accent/25 bg-accent/[0.06]">
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 text-accent-soft" />
              <div>
                <div className="text-sm font-semibold text-white">Single shared evidence set</div>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-300">
                  Timeline (11 events) · Root-cause analysis (87%) · 10 Guardian detections · AI Flight Recorder trail · Human approvals &amp; audit log.
                  Every report below is assembled from these same facts.
                </p>
              </div>
            </div>
            <button onClick={generateAll} className="btn-primary shrink-0 text-sm">
              <Zap className="h-4 w-4" /> Generate all
            </button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Automated Triggers" icon={<Zap className="h-4 w-4" />} />
          <ul className="divide-y divide-navy-700">
            {REPORT_TRIGGERS.map((t, i) => {
              const fired = step >= t.revealStep
              return (
                <li key={i} className="flex items-center justify-between gap-2 px-4 py-2 text-xs">
                  <span className={fired ? 'text-slate-200' : 'text-slate-500'}>{t.label}</span>
                  {fired ? (
                    <span className="pill bg-status-normal/15 text-status-normal ring-1 ring-inset ring-status-normal/30">fired</span>
                  ) : (
                    <span className="text-[10px] text-slate-500">pending</span>
                  )}
                </li>
              )
            })}
          </ul>
        </Card>
      </div>

      {/* Ticket link band */}
      {ticketOpen && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-navy-700 bg-navy-850/60 px-5 py-3 text-sm">
          <Ticket className="h-4 w-4 text-accent-soft" />
          <span className="text-slate-300">Reports are linked to</span>
          <span className="font-mono text-white">{ticketId(ticketVendor)}</span>
          <span className="text-slate-400">in {connector.name}.</span>
          <Link to="/ticketing" className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent-soft hover:text-accent">
            View ticket <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Report selector cards */}
      <div data-present="reports-grid" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {REPORTS.map((r) => {
          const Icon = ICONS[r.id]
          const isReady = !!generated[r.id]
          const isApproved = !!reportApprovals[r.id]
          const active = r.id === selected
          return (
            <button
              key={r.id}
              onClick={() => runGenerate(r.id)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                active ? 'border-accent/50 bg-accent/10 ring-1 ring-inset ring-accent/30' : 'border-navy-700 bg-navy-850/60 hover:bg-navy-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-accent-soft" />
                {generating === r.id ? (
                  <Loader2 className="h-4 w-4 animate-spin text-accent-soft" />
                ) : isReady ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-status-normal">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Ready
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-500">Not generated</span>
                )}
              </div>
              <div className="mt-2 text-sm font-semibold text-white">{r.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{r.audience}</div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{r.purpose}</p>
              {r.requiresApproval && (
                <div className="mt-2">
                  {isApproved ? (
                    <span className="pill bg-status-normal/15 text-status-normal ring-1 ring-inset ring-status-normal/30">Approved</span>
                  ) : (
                    <span className="pill bg-status-warning/15 text-status-warning ring-1 ring-inset ring-status-warning/30">Approval required</span>
                  )}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Selected report detail */}
      <Card className="animate-fade-in">
        <CardHeader
          title={report.label}
          subtitle={`${report.audience} · trigger: ${report.trigger}`}
          icon={<FileText className="h-4 w-4" />}
          action={<Confidence value={report.confidence} />}
        />

        {report.disclaimer && (
          <div className="mx-5 mt-4 rounded-lg border-l-4 border-gold bg-gold/10 px-4 py-2.5 text-xs text-gold-soft">
            {report.disclaimer}
          </div>
        )}

        {generating === report.id ? (
          <div className="flex items-center gap-3 p-10 text-sm text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin text-accent-soft" /> Generating grounded {report.label.toLowerCase()}…
          </div>
        ) : !isGenerated ? (
          <div className="flex flex-col items-start gap-3 p-8">
            <p className="text-sm text-slate-400">This report has not been generated yet.</p>
            <button onClick={() => runGenerate(report.id)} className="btn-primary text-sm">
              <Sparkles className="h-4 w-4" /> Generate {report.label}
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 p-6">
              {report.sections.map((s, i) => (
                <div key={i} className="animate-fade-in">
                  <div className="stat-label text-accent-soft">{s.heading}</div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">{s.body}</p>
                </div>
              ))}
            </div>

            {/* Approval + export toolbar */}
            <div className="flex flex-wrap items-center gap-3 border-t border-navy-700 px-6 py-4">
              {report.requiresApproval && (
                approved ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-status-normal">
                    <CheckCircle2 className="h-4 w-4" /> Approved for distribution
                  </span>
                ) : (
                  <button onClick={() => approveReport(report.id)} className="btn-success text-sm">
                    <CheckCircle2 className="h-4 w-4" /> Approve for release
                  </button>
                )
              )}

              <div className={`flex flex-wrap items-center gap-2 ${needsApproval ? 'opacity-40' : ''}`}>
                <span className="stat-label mr-1">Export</span>
                <ExportBtn label="PDF" icon={Printer} onClick={() => exportReport(report, 'pdf')} disabled={needsApproval} />
                <ExportBtn label="HTML" icon={FileCode} onClick={() => exportReport(report, 'html')} disabled={needsApproval} />
                <ExportBtn label="Markdown" icon={Download} onClick={() => exportReport(report, 'markdown')} disabled={needsApproval} />
                <ExportBtn label="JSON" icon={FileJson} onClick={() => exportReport(report, 'json')} disabled={needsApproval} />
              </div>

              {needsApproval && (
                <span className="text-xs text-status-warning">Approve before exporting or distributing.</span>
              )}
            </div>
          </>
        )}
      </Card>

      <p className="text-xs text-slate-500">
        Reports are illustrative prototype drafts built from synthetic data. The Regulator Package is a regulator-ready draft for review, not a completed submission.
      </p>
    </div>
  )
}

function ExportBtn({
  label, icon: Icon, onClick, disabled,
}: {
  label: string; icon: typeof Download; onClick: () => void; disabled?: boolean
}) {
  return (
    <button onClick={onClick} disabled={disabled} className="btn-ghost !py-1.5 text-xs">
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  )
}
