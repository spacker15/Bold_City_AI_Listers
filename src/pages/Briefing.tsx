import { useState } from 'react'
import { FileText, Sparkles, Loader2, ShieldCheck, Wrench, Scale, Copy, Check } from 'lucide-react'
import { Card, CardHeader, SectionHeading, Confidence } from '../components/ui'
import { BRIEFINGS } from '../data/briefing'
import { generate, AI_MODE } from '../lib/ai'

type Kind = 'executive' | 'technical' | 'regulatory'

const TABS: { kind: Kind; label: string; icon: typeof FileText }[] = [
  { kind: 'executive', label: 'Executive Update', icon: ShieldCheck },
  { kind: 'technical', label: 'Technical Summary', icon: Wrench },
  { kind: 'regulatory', label: 'Regulatory Evidence', icon: Scale },
]

export default function Briefing() {
  const [kind, setKind] = useState<Kind>('executive')
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState<Record<Kind, boolean>>({ executive: true, technical: false, regulatory: false })
  const [copied, setCopied] = useState(false)
  const briefing = BRIEFINGS[kind]

  const runGenerate = async (k: Kind) => {
    setKind(k)
    if (generated[k]) return
    setGenerating(true)
    await generate(() => ({ data: null, confidence: 90, grounding: [] }), 800)
    setGenerating(false)
    setGenerated((g) => ({ ...g, [k]: true }))
  }

  const copy = () => {
    const text = `${briefing.label}\n\n${briefing.sections.map((s) => `${s.heading}\n${s.body}`).join('\n\n')}`
    navigator.clipboard?.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Incident Commander"
        title="Executive Briefing"
        description="One click turns the full incident picture into an audience-ready update — for executives, engineers, or regulators. Every briefing is grounded in the same evidence set."
        right={<span className="rounded-md bg-navy-800 px-2.5 py-1 font-mono text-[11px] text-slate-400 ring-1 ring-inset ring-navy-700">AI mode: {AI_MODE}</span>}
      />

      {/* Generate buttons */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.kind}
            onClick={() => runGenerate(t.kind)}
            className={`btn ${kind === t.kind ? 'btn-primary' : 'btn-ghost'}`}
          >
            {generating && kind === t.kind ? <Loader2 className="h-4 w-4 animate-spin" /> : <t.icon className="h-4 w-4" />}
            Generate {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <Card className="animate-fade-in">
          <CardHeader
            title={briefing.label}
            subtitle={briefing.audience}
            icon={<FileText className="h-4 w-4" />}
            action={
              <button onClick={copy} className="btn-ghost !py-1.5 text-xs">
                {copied ? <Check className="h-3.5 w-3.5 text-status-normal" /> : <Copy className="h-3.5 w-3.5" />} {copied ? 'Copied' : 'Copy'}
              </button>
            }
          />
          {generating ? (
            <div className="flex items-center gap-3 p-10 text-sm text-slate-400">
              <Loader2 className="h-5 w-5 animate-spin text-accent-soft" /> Generating grounded {briefing.label.toLowerCase()}…
            </div>
          ) : (
            <div className="space-y-4 p-6">
              {briefing.sections.map((s, i) => (
                <div key={i} className="animate-fade-in">
                  <div className="stat-label text-accent-soft">{s.heading}</div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">{s.body}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card className="border-accent/30 bg-accent/[0.06] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-accent-soft"><Sparkles className="h-4 w-4" /> Grounded &amp; Explainable</div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              This briefing is assembled from the incident timeline, root-cause analysis, Guardian detections, and recorded approvals — no unverified claims.
            </p>
            <div className="mt-3"><Confidence value={90} /></div>
          </Card>
          <Card className="p-5">
            <div className="stat-label mb-2">Included evidence</div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>› Unified incident timeline (11 events)</li>
              <li>› Root-cause analysis (87% confidence)</li>
              <li>› 10 Guardian detections</li>
              <li>› AI Flight Recorder trail</li>
              <li>› Human approvals &amp; audit log</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
