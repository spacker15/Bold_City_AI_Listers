import { Crosshair, Sparkles, CheckCircle2, FlaskConical, ListChecks, Layers } from 'lucide-react'
import { Card, CardHeader, SectionHeading, Confidence, Gauge } from '../components/ui'
import { ScenarioNote } from '../components/ScenarioNote'
import { ROOT_CAUSE } from '../data/rootcause'
import { CORRELATION_RULES, RELATIONSHIP_META } from '../lib/correlation'

export default function RootCause() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Incident Commander"
        title="Root Cause & Correlation"
        description="Transparent, rule-based correlation. Every conclusion is backed by evidence and a confidence score — no black box."
        right={<Confidence value={ROOT_CAUSE.primary.confidence} />}
      />

      <ScenarioNote />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Primary + contributing */}
        <div className="space-y-4 lg:col-span-2">
          <Card anchor="root-primary" className="border-status-critical/30">
            <CardHeader
              title="Primary Root Cause"
              icon={<Crosshair className="h-4 w-4 text-status-critical" />}
              action={<span className="pill bg-status-critical/15 text-status-critical ring-1 ring-inset ring-status-critical/30">Primary</span>}
            />
            <div className="p-5">
              <h3 className="text-base font-semibold text-white">{ROOT_CAUSE.primary.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{ROOT_CAUSE.primary.detail}</p>
            </div>
          </Card>

          <Card className="border-status-high/30">
            <CardHeader
              title="Contributing Factor"
              icon={<Layers className="h-4 w-4 text-status-high" />}
              action={<span className="pill bg-status-high/15 text-status-high ring-1 ring-inset ring-status-high/30">Control Gap</span>}
            />
            <div className="p-5">
              <h3 className="text-base font-semibold text-white">{ROOT_CAUSE.contributing.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{ROOT_CAUSE.contributing.detail}</p>
            </div>
          </Card>

          {/* AI explanation */}
          <Card className="border-accent/30 bg-accent/[0.06]">
            <CardHeader title="AI Explanation" icon={<Sparkles className="h-4 w-4" />} action={<span className="text-[10px] font-semibold uppercase tracking-wide text-accent-soft">Sentinel AI</span>} />
            <div className="p-5">
              <p className="text-sm leading-relaxed text-slate-200">{ROOT_CAUSE.aiExplanation}</p>
            </div>
          </Card>
        </div>

        {/* Confidence + evidence */}
        <div className="space-y-4">
          <Card className="flex flex-col items-center p-6">
            <Gauge value={ROOT_CAUSE.primary.confidence} label="Confidence" />
            <p className="mt-3 text-center text-xs text-slate-400">
              Confidence is the sum of applied correlation-rule weights.
            </p>
          </Card>

          <Card>
            <CardHeader title="Supporting Evidence" icon={<CheckCircle2 className="h-4 w-4" />} />
            <ul className="space-y-2.5 p-5">
              {ROOT_CAUSE.evidence.map((e, i) => (
                <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-status-normal" />
                  {e}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      {/* Hypotheses */}
      <Card>
        <CardHeader title="Alternative Hypotheses" subtitle="Ranked by confidence; competing explanations evaluated and scored." icon={<FlaskConical className="h-4 w-4" />} />
        <div className="space-y-3 p-5">
          {ROOT_CAUSE.hypotheses.map((h) => (
            <div key={h.id} className={`rounded-lg border p-3 ${h.primary ? 'border-status-critical/40 bg-status-critical/[0.06]' : 'border-navy-700 bg-navy-850/40'}`}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {h.primary && <span className="pill bg-status-critical/15 text-status-critical ring-1 ring-inset ring-status-critical/30">Selected</span>}
                  <span className="text-sm font-medium text-slate-100">{h.label}</span>
                </div>
                <span className="font-mono text-sm text-slate-300">{h.confidence}%</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-700">
                <div className={`h-full rounded-full ${h.primary ? 'bg-status-critical' : 'bg-slate-500'}`} style={{ width: `${h.confidence}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-400">{h.reasoning}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Correlation rules + validation */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Applied Correlation Rules" subtitle="Deterministic rules Sentinel used to reach this conclusion." icon={<Layers className="h-4 w-4" />} />
          <div className="divide-y divide-navy-700">
            {CORRELATION_RULES.map((r) => {
              const meta = RELATIONSHIP_META[r.outcome]
              return (
                <div key={r.id} className="flex items-start gap-3 px-5 py-3">
                  <span className="mt-0.5 font-mono text-[10px] text-slate-500">+{r.weight}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-slate-200"><span className="text-slate-400">If</span> {r.when}</div>
                    <div className="text-xs text-slate-200"><span className="text-slate-400">then</span> {r.then}</div>
                  </div>
                  <span className={`pill shrink-0 ${meta.className}`}>{meta.label}</span>
                </div>
              )
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recommended Validation Steps" icon={<ListChecks className="h-4 w-4" />} />
          <ol className="space-y-2.5 p-5">
            {ROOT_CAUSE.validation.map((v, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-300">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-700 text-[11px] font-semibold text-slate-300">{i + 1}</span>
                {v}
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  )
}
