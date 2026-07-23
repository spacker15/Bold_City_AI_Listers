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
  Waypoints,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  badge?: 'critical' | 'warning'
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export const NAV: NavGroup[] = [
  {
    title: 'Command',
    items: [{ to: '/', label: 'Executive Overview', icon: LayoutDashboard }],
  },
  {
    title: 'Incident Commander',
    items: [
      { to: '/incident', label: 'Active Incident', icon: AlertTriangle, badge: 'critical' },
      { to: '/timeline', label: 'Unified Timeline', icon: GitBranch },
      { to: '/root-cause', label: 'Root Cause', icon: Crosshair },
      { to: '/dependencies', label: 'Dependency Graph', icon: Network },
    ],
  },
  {
    title: 'AI Guardian',
    items: [
      { to: '/agents', label: 'Agent Fleet', icon: Bot },
      { to: '/trust', label: 'Top 10 Trust Indicators', icon: ShieldCheck },
      { to: '/flight-recorder', label: 'AI Flight Recorder', icon: Video },
      { to: '/detections', label: 'Policy & Detection', icon: Radar, badge: 'critical' },
    ],
  },
  {
    title: 'Closed-Loop Control',
    items: [
      { to: '/control-loop', label: 'Control Loop', icon: Workflow, badge: 'critical' },
      { to: '/network', label: 'Network & DMZ', icon: Waypoints },
    ],
  },
  {
    title: 'Response & Value',
    items: [
      { to: '/actions', label: 'Action Center', icon: CheckSquare, badge: 'warning' },
      { to: '/briefing', label: 'Executive Briefing', icon: FileText },
      { to: '/impact', label: 'Business Impact', icon: TrendingUp },
    ],
  },
]
