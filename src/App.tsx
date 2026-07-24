import { Routes, Route, Navigate } from 'react-router-dom'
import { AppStateProvider } from './store/AppState'
import { Layout } from './components/Layout'
import Overview from './pages/Overview'
import Incident from './pages/Incident'
import Timeline from './pages/Timeline'
import RootCause from './pages/RootCause'
import Dependencies from './pages/Dependencies'
import AgentFleet from './pages/AgentFleet'
import AgentDetail from './pages/AgentDetail'
import TrustIndicators from './pages/TrustIndicators'
import FlightRecorder from './pages/FlightRecorder'
import Detections from './pages/Detections'
import ActionCenter from './pages/ActionCenter'
import Briefing from './pages/Briefing'
import BusinessImpact from './pages/BusinessImpact'
import ControlLoop from './pages/ControlLoop'
import NetworkContainment from './pages/NetworkContainment'
import Ticketing from './pages/Ticketing'
import Reports from './pages/Reports'
import Roadmap from './pages/Roadmap'
import PlatformGuide from './pages/PlatformGuide'
import Presentation from './pages/Presentation'

export default function App() {
  return (
    <AppStateProvider>
      <Routes>
        <Route path="/present" element={<Presentation />} />
        <Route element={<Layout />}>
          {/* Agent Fleet is the default landing tab */}
          <Route path="/" element={<Navigate to="/agents" replace />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/incident" element={<Incident />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/root-cause" element={<RootCause />} />
          <Route path="/dependencies" element={<Dependencies />} />
          <Route path="/agents" element={<AgentFleet />} />
          <Route path="/agents/:id" element={<AgentDetail />} />
          <Route path="/trust" element={<TrustIndicators />} />
          <Route path="/trust/:id" element={<TrustIndicators />} />
          <Route path="/flight-recorder" element={<FlightRecorder />} />
          <Route path="/detections" element={<Detections />} />
          <Route path="/control-loop" element={<ControlLoop />} />
          <Route path="/network" element={<NetworkContainment />} />
          <Route path="/actions" element={<ActionCenter />} />
          <Route path="/briefing" element={<Briefing />} />
          <Route path="/impact" element={<BusinessImpact />} />
          <Route path="/ticketing" element={<Ticketing />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/guide" element={<PlatformGuide />} />
        </Route>
      </Routes>
    </AppStateProvider>
  )
}
