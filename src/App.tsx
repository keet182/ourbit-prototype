import { useEffect, useRef, useState } from 'react'
import { NotificationBanner } from './components/NotificationBanner'
import { BANNER_MS } from './data/introScript'
import { useIntroFlow } from './flow/useIntroFlow'
import { useNetworkRequest } from './flow/useNetworkRequest'
import { Home } from './screens/Home'
import { CompanyPage } from './screens/CompanyPage'
import { Jobs } from './screens/Jobs'
import { Messages } from './screens/Messages'

export default function App() {
  const [screen, setScreen] = useState<'home' | 'messages' | 'company' | 'jobs'>('home')
  const [companyId, setCompanyId] = useState('nw')
  // Where Opportunities opens: a company search and, optionally, one job already picked.
  const [jobsStart, setJobsStart] = useState<{ query: string; jobId: string | null; n: number }>({ query: '', jobId: null, n: 0 })
  const [cameFrom, setCameFrom] = useState<'home' | 'jobs'>('home')
  // These live here so requests keep moving along while you switch screens.
  const flow = useIntroFlow()
  const net = useNetworkRequest()
  const goHome = () => setScreen('home')
  const goMessages = () => setScreen('messages')
  const goJobs = (query = '', jobId: string | null = null) => {
    setJobsStart((s) => ({ query, jobId, n: s.n + 1 }))
    setScreen('jobs')
  }
  const goCompany = (id: string, from: 'home' | 'jobs') => {
    setCompanyId(id)
    setCameFrom(from)
    setScreen('company')
  }
  const nav = { onHome: goHome, onMessages: goMessages, onOpportunities: () => goJobs() }

  // Morgan accepted a direct request: open the chat and tell you.
  useEffect(() => {
    if (net.stage === 'accepted') flow.acceptDirect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [net.stage])

  // The banner shows whenever Morgan accepts, then goes away by itself.
  const [banner, setBanner] = useState<'intro' | 'network' | null>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => {
    if (flow.stage !== 'accepted') return
    setBanner(flow.origin)
    timer.current = window.setTimeout(() => setBanner(null), BANNER_MS)
    return () => window.clearTimeout(timer.current)
  }, [flow.stage, flow.origin])

  return (
    <>
      {screen === 'home' && (
        <Home
          flow={flow}
          net={net}
          {...nav}
          onViewCompany={(id) => goCompany(id, 'home')}
          onLearnMore={(name) => goJobs(name)}
        />
      )}
      {screen === 'messages' && <Messages flow={flow} {...nav} />}
      {screen === 'company' && (
        <CompanyPage
          key={companyId}
          companyId={companyId}
          {...nav}
          onBack={() => (cameFrom === 'jobs' ? goJobs() : goHome())}
          onOpenJob={(jobId, company) => goJobs(company, jobId)}
        />
      )}
      {screen === 'jobs' && (
        <Jobs
          key={jobsStart.n}
          initialQuery={jobsStart.query}
          initialJobId={jobsStart.jobId}
          {...nav}
          onViewCompany={(id) => goCompany(id, 'jobs')}
        />
      )}
      {banner && (
        <NotificationBanner
          title="Morgan accepted your request."
          body="You’re connected and can message now."
          action="Message Morgan"
          onAction={() => {
            setBanner(null)
            goMessages()
          }}
          onClose={() => setBanner(null)}
        />
      )}
    </>
  )
}
