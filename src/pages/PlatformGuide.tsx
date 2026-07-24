import { Link } from 'react-router-dom'
import { BookOpen, Play, ArrowRight, Compass } from 'lucide-react'
import { Card, CardHeader, SectionHeading } from '../components/ui'
import { DEMO_STEPS } from '../store/AppState'

interface GuideEntry {
  to: string
  page: string
  users: string
  data: string
  actions: string
}

const GUIDE: GuideEntry[] = [
  { to: '/overview', page: 'Executive Overview', users: 'Technical executives, operational risk', data: 'Enterprise & domain health, active incident, highest-risk agent, residual risk, top actions, ticket & report readiness.', actions: 'Scan posture, drill into the incident, jump to actions.' },
  { to: '/incident', page: 'Incident Detail', users: 'Incident managers, SRE, application owners', data: 'Incident facts, affected services, AI summary, participating teams, ticket status.', actions: 'Review correlated impact; open timeline, root cause, and the ticket.' },
  { to: '/timeline', page: 'Unified Timeline', users: 'Incident responders', data: 'Correlated release, infra, cyber, AI-agent, and business events with relationship labels.', actions: 'Distinguish primary cause vs contributing vs correlated events.' },
  { to: '/root-cause', page: 'Root Cause', users: 'SRE, engineering', data: 'Probable root cause, confidence, alternative hypotheses, supporting evidence.', actions: 'Validate the hypothesis before approving remediation.' },
  { to: '/agents', page: 'Agent Fleet', users: 'AI Governance, security', data: 'Every monitored agent with risk score, drift, policy status, and business mapping.', actions: 'Triage the fleet; open an agent for detail.' },
  { to: '/trust', page: 'Top 10 Trust Indicators', users: 'AI Governance', data: 'Ten runtime trust indicators with score, status, baseline, observed behavior, and recommendation.', actions: 'Assess agent runtime risk consistently.' },
  { to: '/detections', page: 'Policy & Detection', users: 'Security operations', data: 'Runtime detections with evidence, confidence, response, and technique mapping.', actions: 'Investigate and contain policy violations.' },
  { to: '/control-loop', page: 'Closed-Loop Control', users: 'Security & operations', data: 'Detect → Decide → Revoke → Kill → Contain → Investigate → Recover, with approval gates.', actions: 'Watch out-of-band containment; approve human-gated stages.' },
  { to: '/actions', page: 'Response Center', users: 'Incident commander', data: 'Recommended actions, approval level, enforcement point, response & recovery status, evidence.', actions: 'Approve, reject, or request info on each recommendation.' },
  { to: '/impact', page: 'Business Impact', users: 'Executives, operational risk', data: 'Financial, client, operational, regulatory, reputational, and cyber risk; blast radius; max plausible loss.', actions: 'Translate technical behavior into business consequence.' },
  { to: '/ticketing', page: 'Ticketing', users: 'Incident managers', data: 'Vendor-agnostic connector, ticket record, lifecycle timeline, attached evidence & report links.', actions: 'Switch connector; open, update, and track the ticket.' },
  { to: '/reports', page: 'Reports', users: 'All audiences', data: 'Six audience reports from one evidence set; approval and export status.', actions: 'Generate, approve, and export (PDF/HTML/Markdown/JSON).' },
  { to: '/roadmap', page: 'Roadmap', users: 'Stakeholders', data: 'Prototype scope plus Phases 2–5.', actions: 'Understand current vs future functionality.' },
]

export default function PlatformGuide() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Platform Guide"
        title="Standard Operating Guide"
        description="What each page does, who it is for, the key data it shows, and the actions available — plus how the guided demo scenario flows end to end."
        right={<Link to="/present" className="btn-ghost text-sm"><Play className="h-4 w-4" /> Presentation Mode</Link>}
      />

      <Card className="border-accent/25 bg-accent/[0.06]">
        <div className="flex items-start gap-3 p-5">
          <Compass className="mt-0.5 h-5 w-5 text-accent-soft" />
          <div>
            <div className="text-sm font-semibold text-white">Core product question</div>
            <p className="mt-1 text-sm leading-relaxed text-slate-200">
              If an AI agent behaves unexpectedly, what does it mean for the business, and what should happen next?
            </p>
            <p className="mt-2 text-xs text-slate-400">Mission: Detect · Correlate · Govern · Respond · Report · Recover.</p>
          </div>
        </div>
      </Card>

      {/* Page reference */}
      <Card>
        <CardHeader title="Page Reference" icon={<BookOpen className="h-4 w-4" />} subtitle="Intended users · key data · available actions" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700 text-left text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-2.5 font-semibold">Page</th>
                <th className="px-3 py-2.5 font-semibold">Intended users</th>
                <th className="px-3 py-2.5 font-semibold">Key data</th>
                <th className="px-5 py-2.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700">
              {GUIDE.map((g) => (
                <tr key={g.to} className="hover:bg-navy-800">
                  <td className="px-5 py-2.5">
                    <Link to={g.to} className="inline-flex items-center gap-1 font-medium text-accent-soft hover:text-accent">
                      {g.page} <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-slate-400">{g.users}</td>
                  <td className="px-3 py-2.5 text-xs text-slate-300">{g.data}</td>
                  <td className="px-5 py-2.5 text-xs text-slate-400">{g.actions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Demo flow */}
      <Card>
        <CardHeader title="How the Demo Scenario Flows" icon={<Play className="h-4 w-4" />} subtitle="Ten steps · press “Run Demo Scenario” in the control bar" />
        <ol className="grid gap-2 p-5 sm:grid-cols-2">
          {DEMO_STEPS.map((s) => (
            <li key={s.step} className="flex gap-3 rounded-lg bg-navy-850/60 p-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent-soft ring-1 ring-inset ring-accent/40">
                {s.step}
              </span>
              <div>
                <div className="text-sm font-semibold text-slate-100">{s.label}</div>
                <div className="text-xs text-slate-400">{s.detail}</div>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <p className="text-xs text-slate-500">
        Prototype for the 10th Anniversary Global Hackathon by Bold City AI-Listers. All data is synthetic and metrics are illustrative prototype estimates.
      </p>
    </div>
  )
}
