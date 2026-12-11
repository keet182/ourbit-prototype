import { useMemo, useState } from 'react'
import { FilterPanel } from '../components/FilterPanel'
import { NavBar } from '../components/NavBar'
import { NetworkMap } from '../components/NetworkMap'
import { CompanyPanel } from '../components/CompanyPanel'
import { ProfilePanel } from '../components/ProfilePanel'
import { AddToNetworkModal, AskIntroModal, IntroSentModal, RequestSentModal } from '../components/IntroModals'
import { INTRO_PERSON_ID } from '../data/introScript'
import { companies, edges, me, people, promoteToFirstDegree, type CreativeField } from '../data/network'
import type { IntroFlow } from '../flow/useIntroFlow'
import type { NetworkRequest } from '../flow/useNetworkRequest'
import './Home.css'

// Everything on the map that can be filtered by creative field.
const filterable = [me, ...people, ...companies]

interface Props {
  flow: IntroFlow
  net: NetworkRequest
  onHome: () => void
  onMessages: () => void
  onOpportunities: () => void
  onViewCompany: (companyId: string) => void
  onLearnMore: (company: string) => void
}

export function Home({ flow, net, onHome, onMessages, onOpportunities, onViewCompany, onLearnMore }: Props) {
  const [selectedFields, setSelectedFields] = useState<ReadonlySet<CreativeField>>(new Set())
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [modal, setModal] = useState<'ask' | 'sent' | 'add' | 'added' | null>(null)

  // Once Morgan accepts, their node recolors in place to 1st degree.
  const data = flow.stage === 'accepted' ? promoteToFirstDegree(INTRO_PERSON_ID) : { people, edges }

  // Lit ids come from each node's `fields` in the data. No fields checked = nothing dimmed.
  const litIds = useMemo(() => {
    if (selectedFields.size === 0) return null
    return new Set(
      filterable.filter((n) => n.fields.some((f) => selectedFields.has(f))).map((n) => n.id),
    )
  }, [selectedFields])

  // People, You and companies each open a profile.
  const selectedCompany = companies.find((c) => c.id === selectedId) ?? null
  const selectedPerson = data.people.find((p) => p.id === selectedId) ?? null

  const toggleField =(field: CreativeField) => {
    setSelectedFields((prev) => {
      const next = new Set(prev)
      if (next.has(field)) next.delete(field)
      else next.add(field)
      return next
    })
  }

  return (
    <main className="home">
      <NavBar onHome={onHome} onMessages={onMessages} onOpportunities={onOpportunities} />
      <FilterPanel selectedFields={selectedFields} onToggleField={toggleField} />
      <NetworkMap people={data.people} edges={data.edges} litIds={litIds} selectedId={selectedId} onSelect={setSelectedId} />
      {selectedId === me.id && <ProfilePanel key={me.id} onClose={() => setSelectedId(null)} />}
      {selectedPerson && (
        <ProfilePanel
          key={selectedPerson.id}
          person={selectedPerson}
          onClose={() => setSelectedId(null)}
          intro={
            selectedPerson.id === INTRO_PERSON_ID
              ? {
                  pending: flow.stage === 'waiting' || flow.stage === 'forwarded' || net.stage === 'pending',
                  onAdd: () => {
                    setSelectedId(null)
                    setModal('add')
                  },
                  onAsk: () => {
                    // The design shows the map alone behind the dialog.
                    setSelectedId(null)
                    setModal('ask')
                  },
                  onWithdraw: net.stage === 'pending' ? net.withdraw : flow.withdraw,
                  onMessage: onMessages,
                }
              : undefined
          }
        />
      )}
      {modal === 'ask' && (
        <AskIntroModal
          onClose={() => setModal(null)}
          onSend={() => {
            flow.sendIntro()
            setModal('sent')
          }}
        />
      )}
      {modal === 'add' && (
        <AddToNetworkModal
          onClose={() => setModal(null)}
          onSend={(note) => {
            net.send(note)
            setModal('added')
          }}
        />
      )}
      {modal === 'added' && <RequestSentModal onClose={() => setModal(null)} />}
      {modal === 'sent' && (
        <IntroSentModal
          onClose={() => setModal(null)}
          onView={() => {
            setModal(null)
            onMessages()
          }}
        />
      )}
      {selectedCompany && (
        <CompanyPanel
          key={selectedCompany.id}
          company={selectedCompany}
          onClose={() => setSelectedId(null)}
          onViewProfile={() => onViewCompany(selectedCompany.id)}
          onLearnMore={() => onLearnMore(selectedCompany.name)}
        />
      )}
    </main>
  )
}
