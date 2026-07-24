// ---------------------------------------------------------------------------
// Guided Presentation — the ordered "fleet-to-close" spotlight tour.
//   Each stop navigates to a route, sets the scenario step so gated content is
//   populated, and spotlights a page region marked with data-present="<target>".
//   Narration + titles are pulled from TAB_GUIDES[route].present so the spoken
//   line always matches the tab's own "say this in the demo" copy.
// Driven by src/components/PresentationOverlay.tsx.
// ---------------------------------------------------------------------------

import { TAB_GUIDES } from './tabGuides'
import { PRIMARY_AGENT_ID } from './agents'

export interface TourStop {
  id: string
  route: string
  /** Anchor key, resolved to the DOM node carrying data-present="<target>". */
  target?: string
  title: string
  narration: string
  /** Scenario step to apply on arrival so step-gated content is revealed. */
  scenarioStep?: number
  /** Per-stop autoplay dwell override (ms). */
  autoAdvanceMs?: number
}

export const DEFAULT_STOP_MS = 7000

/** Pull the tab's own title + presenter line so narration stays in one place. */
function guide(key: string): { title: string; narration: string } {
  const g = TAB_GUIDES[key]
  return { title: g.title, narration: g.present }
}

export const TOUR: TourStop[] = [
  { id: 'fleet', route: '/agents', target: 'fleet-register', ...guide('/agents'), scenarioStep: 0 },
  { id: 'agent-detail', route: `/agents/${PRIMARY_AGENT_ID}`, target: 'agent-identity', ...guide('/agents/:id'), scenarioStep: 0 },
  { id: 'overview', route: '/overview', target: 'overview-health', ...guide('/overview'), scenarioStep: 1 },
  { id: 'incident', route: '/incident', target: 'incident-detail', ...guide('/incident'), scenarioStep: 5 },
  { id: 'timeline', route: '/timeline', target: 'timeline-rail', ...guide('/timeline'), scenarioStep: 8 },
  { id: 'root-cause', route: '/root-cause', target: 'root-primary', ...guide('/root-cause'), scenarioStep: 8 },
  // The next two are trimmable for a tighter deck without touching other code.
  { id: 'dependencies', route: '/dependencies', target: 'dep-graph', ...guide('/dependencies'), scenarioStep: 8 },
  { id: 'trust', route: '/trust', target: 'trust-grid', ...guide('/trust'), scenarioStep: 8 },
  { id: 'flight-recorder', route: '/flight-recorder', target: 'flight-recorder', ...guide('/flight-recorder'), scenarioStep: 8 },
  { id: 'detections', route: '/detections', target: 'detections-list', ...guide('/detections'), scenarioStep: 8 },
  { id: 'control-loop', route: '/control-loop', target: 'control-lifecycle', ...guide('/control-loop'), scenarioStep: 9 },
  { id: 'network', route: '/network', target: 'network-map', ...guide('/network'), scenarioStep: 9 },
  { id: 'actions', route: '/actions', target: 'actions-ledger', ...guide('/actions'), scenarioStep: 9 },
  { id: 'impact', route: '/impact', target: 'impact-metrics', ...guide('/impact'), scenarioStep: 10 },
  { id: 'ticketing', route: '/ticketing', target: 'ticket-record', ...guide('/ticketing'), scenarioStep: 10 },
  { id: 'reports', route: '/reports', target: 'reports-grid', ...guide('/reports'), scenarioStep: 10 },
  { id: 'roadmap', route: '/roadmap', target: 'roadmap-phases', ...guide('/roadmap'), scenarioStep: 10, autoAdvanceMs: 12000 },
]

export const TOUR_LENGTH = TOUR.length
