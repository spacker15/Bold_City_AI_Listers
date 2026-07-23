import {
  LayoutDashboard,
  AlertTriangle,
  GitBranch,
  Crosshair,
  Network,
  Bot,
  ShieldCheck,
  Video,
  Radar,
  CheckSquare,
  FileText,
  TrendingUp,
  Workflow,
  Ticket,
  Map,
  BookOpen,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  badge?: 'critical' | 'warning'
}

// The default, first tab.
export const AGENT_FLEET_ITEM: NavItem = { to: '/agents', label: 'Agent Fleet', icon: Bot }

// Everything else lives in the dropdown, in a sensible reading order.
export const MORE_ITEMS: NavItem[] = [
  { to: '/overview', label: 'Executive Overview', icon: LayoutDashboard },
  { to: '/incident', label: 'Active Incident', icon: AlertTriangle, badge: 'critical' },
  { to: '/timeline', label: 'Unified Timeline', icon: GitBranch },
  { to: '/root-cause', label: 'Root Cause', icon: Crosshair },
  { to: '/dependencies', label: 'Dependency Graph', icon: Network },
  { to: '/trust', label: 'Top 10 Trust Indicators', icon: ShieldCheck },
  { to: '/flight-recorder', label: 'AI Flight Recorder', icon: Video },
  { to: '/detections', label: 'Policy & Detection', icon: Radar, badge: 'critical' },
  { to: '/control-loop', label: 'Closed-Loop Control', icon: Workflow, badge: 'critical' },
  { to: '/actions', label: 'Response Center', icon: CheckSquare, badge: 'warning' },
  { to: '/impact', label: 'Business Impact', icon: TrendingUp },
  { to: '/ticketing', label: 'Ticketing', icon: Ticket },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/roadmap', label: 'Roadmap', icon: Map },
  { to: '/guide', label: 'Platform Guide', icon: BookOpen },
]
