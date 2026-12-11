import { useEffect, useRef, useState } from 'react'
import searchIcon from '../assets/search.svg'
import sendIcon from '../assets/send.svg'
import { NavBar } from '../components/NavBar'
import { CONVERSATIONS, type Conversation, type PastMessage } from '../data/conversations'
import { REQUESTS, type Request } from '../data/requests'
import { NOTE_TO_MORGAN, NOTE_TO_PRIYA } from '../data/introScript'
import type { IntroFlow } from '../flow/useIntroFlow'
import './Messages.css'

type Tab = 'messages' | 'requests'

interface Props {
  flow: IntroFlow
  onHome: () => void
  onMessages: () => void
  onOpportunities: () => void
}

function Search() {
  return (
    <label className="msg-search">
      <img src={searchIcon} alt="" width={21} height={21} />
      <input type="text" placeholder="Search messages" />
    </label>
  )
}

function Avatar({ initials, size = 36, tone = 'pink' }: { initials: string; size?: number; tone?: 'pink' | 'green' }) {
  return (
    <div className={`m-avatar m-avatar--${tone}`} style={{ width: size, height: size, fontSize: size * 0.33 }}>
      {initials}
    </div>
  )
}

function Row({ initials, name, sub, date, selected, onClick }: {
  initials: string
  name: string
  sub: string
  date: string
  selected?: boolean
  onClick?: () => void
}) {
  return (
    <button type="button" className={'row' + (selected ? ' row--selected' : '')} onClick={onClick}>
      <Avatar initials={initials} />
      <span className="row__text">
        <span className="row__name">{name}</span>
        <span className="row__sub">{sub}</span>
      </span>
      <span className="row__date">{date}</span>
    </button>
  )
}

const CHIPS = ['SENT', 'WITH PRIYA', 'MORGAN REVIEWING', 'REPLY']

function Status({ stage }: { stage: 'waiting' | 'forwarded' }) {
  // index of the step you are on; earlier ones are done
  const current = stage === 'waiting' ? 1 : 2
  const labels = [...CHIPS]
  if (stage === 'forwarded') labels[1] = 'PRIYA FORWARDED'
  return (
    <div className="status">
      <p className="status__label">STATUS</p>
      <div className="status__chips">
        {labels.map((label, i) => (
          <span key={label} className="status__item">
            {i > 0 && <span className={'status__dash' + (i <= current ? ' status__dash--on' : '')} />}
            <span className={'chip ' + (i < current ? 'chip--done' : i === current ? 'chip--now' : 'chip--next')}>{label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function RequestDetail({ flow }: { flow: IntroFlow }) {
  const stage = flow.stage as 'waiting' | 'forwarded'
  return (
    <section className="detail">
      <header className="detail__head">
        <Avatar initials="MT" size={86} />
        <div>
          <h2 className="detail__name">
            Morgan Tate <span className="badge badge--2">2ND</span>
          </h2>
          <p className="detail__role">Product designer @ Northwind Labs</p>
          <button className="small-btn small-btn--dark" type="button">
            View profile
          </button>
        </div>
      </header>
      <div className="detail__body">
        <Status stage={stage} />
        <h3 className="detail__label">Your message to Priya</h3>
        <p className="quote">{NOTE_TO_PRIYA}</p>
        <h3 className="detail__label">Your message to Morgan</h3>
        <p className="quote">{NOTE_TO_MORGAN}</p>
      </div>
      <footer className="detail__foot">
        <p className="foot__title">
          {stage === 'waiting' ? 'Waiting on Priya to forward your intro' : 'Priya forwarded your intro to Morgan'}
        </p>
        <p className="foot__sub">
          {stage === 'waiting'
            ? 'Morgan’s reply will show up here once Priya forwards it. If she doesn’t, you’ll only see Pending.'
            : 'Morgan’s reply will show up here. If Morgan declines, you’ll only see Pending.'}
        </p>
        <div className="foot__buttons">
          <button className="small-btn small-btn--coral" type="button">
            Message Priya
          </button>
          <button className="small-btn small-btn--outline" type="button" onClick={flow.withdraw}>
            Withdraw request
          </button>
        </div>
      </footer>
    </section>
  )
}

type Item =
  | { kind: 'day'; id: string; text: string }
  | { kind: 'msg'; id: string; from: 'me' | 'them'; time: string; lines: string[] }

interface ViewProps {
  name: string
  initials: string
  role: string
  items: Item[]
  draft: string
  onDraft: (v: string) => void
  onSend: () => void
  disabled?: boolean
}

// The chat panel: header, history and the type box. Used for Morgan and for past conversations.
function ChatView({ name, initials, role, items, draft, onDraft, onSend, disabled }: ViewProps) {
  const bottom = useRef<HTMLDivElement>(null)
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: 'end' })
  }, [items, name])
  return (
    <section className="detail">
      <header className="detail__head detail__head--chat">
        <Avatar initials={initials} size={86} />
        <div>
          <h2 className="detail__name">
            {name} <span className="badge badge--1">1ST</span>
          </h2>
          <p className="detail__role">{role}</p>
        </div>
      </header>
      <div className="chat">
        {items.map((it) =>
          it.kind === 'day' ? (
            <p key={it.id} className="chat__day">
              {it.text.split('\n').map((t, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {t}
                </span>
              ))}
            </p>
          ) : (
            <div key={it.id} className="msg">
              <Avatar initials={it.from === 'me' ? 'KW' : initials} tone={it.from === 'me' ? 'green' : 'pink'} />
              <div>
                <p className="msg__who">
                  <span className="msg__name">{it.from === 'me' ? 'Kaitlyn Wang' : name}</span>
                  <span className="msg__time">{it.time.toUpperCase()}</span>
                </p>
                {it.lines.map((line, i) => (
                  <p key={i} className="msg__text">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ),
        )}
        <div ref={bottom} />
      </div>
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault()
          onSend()
        }}
      >
        <input
          className="composer__input"
          placeholder="Message..."
          value={draft}
          onChange={(e) => onDraft(e.target.value)}
          aria-label="Message"
        />
        <button className="composer__send" type="submit" aria-label="Send" disabled={!draft.trim() || disabled}>
          <img src={sendIcon} alt="" width={21} height={21} />
        </button>
      </form>
    </section>
  )
}

function Chat({ flow }: { flow: IntroFlow }) {
  const items: Item[] = [
    {
      kind: 'day',
      id: 'system',
      text: `MORGAN ACCEPTED YOUR ${flow.origin === 'network' ? 'REQUEST' : 'INTRO REQUEST'}. YOU’RE NOW CONNECTED.\nDEC 2`,
    },
    ...flow.blocks.map((b): Item => ({ kind: 'msg', id: String(b.id), from: b.from === 'me' ? 'me' : 'them', time: b.time, lines: b.lines })),
  ]
  return (
    <ChatView
      name="Morgan Tate"
      initials="MT"
      role="Product designer @ Northwind Labs"
      items={items}
      draft={flow.draft}
      onDraft={flow.setDraft}
      onSend={flow.send}
      disabled={flow.replying}
    />
  )
}

// Group back-to-back messages from the same person into one block, like the live chat does.
function toItems(c: Conversation, extra: PastMessage[]): Item[] {
  const items: Item[] = []
  const days = [...c.days]
  const push = (day: string, m: PastMessage, n: number) => {
    const last = items.at(-1)
    if (last?.kind === 'msg' && last.from === m.from) last.lines.push(m.text)
    else items.push({ kind: 'msg', id: `${day}-${n}`, from: m.from, time: m.time, lines: [m.text] })
  }
  days.forEach((d) => {
    items.push({ kind: 'day', id: `day-${d.label}`, text: d.label })
    d.messages.forEach((m, i) => push(d.label, m, i))
  })
  extra.forEach((m, i) => push('new', m, i))
  return items
}

function PastChat({ conversation, sent, onSend }: { conversation: Conversation; sent: PastMessage[]; onSend: (text: string) => void }) {
  const [draft, setDraft] = useState('')
  return (
    <ChatView
      name={conversation.name}
      initials={conversation.initials}
      role={conversation.role}
      items={toItems(conversation, sent)}
      draft={draft}
      onDraft={setDraft}
      onSend={() => {
        onSend(draft.trim())
        setDraft('')
      }}
    />
  )
}

type Outcome = 'accepted' | 'declined' | 'forwarded' | 'withdrawn'

const KIND_LABEL = { network: 'NETWORK REQUESTS', intro: 'INTRO REQUESTS', message: 'MESSAGE REQUESTS' } as const

// What the row says under the name, and what the panel shows at the bottom.
function summary(r: Request, outcome?: Outcome) {
  const first = r.name.split(' ')[0]
  if (outcome === 'accepted') return { sub: 'Accepted', title: `You’re now connected with ${first}`, text: `${first} is now a 1st degree connection, so you can message each other.` }
  if (outcome === 'declined') return { sub: 'Declined', title: 'Request declined', text: `${first} won’t be told you declined.` }
  if (outcome === 'forwarded')
    return { sub: 'Intro forwarded', title: `You forwarded ${first}’s intro to ${r.introTo!.name}`, text: `${r.introTo!.name} can now read ${first}’s note and decide whether to connect.` }
  if (outcome === 'withdrawn') return { sub: 'Withdrawn', title: 'Request withdrawn', text: `You can send ${first} a new request any time.` }
  if (r.direction === 'sent')
    return r.kind === 'message'
      ? { sub: 'Pending', title: `Waiting on ${first} to accept your message request`, text: 'If they accept, you can chat. A message request never adds either of you to the other’s network.' }
      : { sub: 'Pending', title: `Waiting on ${first} to respond`, text: `${first} will join your network once they accept. If they don’t, you’ll only see Pending.` }
  return r.kind === 'intro'
    ? { sub: `Asks you to introduce them to ${r.introTo!.name}`, title: `${first} asked you to introduce them to ${r.introTo!.name}`, text: `If you forward it, ${r.introTo!.name} reads ${first}’s note and decides whether to connect.` }
    : { sub: 'Wants to join your network', title: `${first} wants to join your network`, text: `If you accept, ${first} becomes a 1st degree connection and you can message each other.` }
}

function RequestPanel({ r, outcome, onOutcome }: { r: Request; outcome?: Outcome; onOutcome: (o: Outcome) => void }) {
  const first = r.name.split(' ')[0]
  const { title, text } = summary(r, outcome)
  const labels = r.kind === 'message' ? ['SENT', `${first.toUpperCase()} REVIEWING`, 'REPLY'] : ['SENT', `${first.toUpperCase()} REVIEWING`, 'CONNECTED']
  return (
    <section className="detail">
      <header className="detail__head">
        <Avatar initials={r.initials} size={86} />
        <div>
          <h2 className="detail__name">
            {r.name} <span className={`badge badge--${r.degree}`}>{r.degree === 2 ? '2ND' : '3RD'}</span>
          </h2>
          <p className="detail__role">{r.role}</p>
          <button className="small-btn small-btn--dark" type="button">
            View profile
          </button>
        </div>
      </header>
      <div className="detail__body">
        {r.direction === 'sent' && !outcome && (
          <div className="status">
            <p className="status__label">STATUS</p>
            <div className="status__chips">
              {labels.map((label, i) => (
                <span key={label} className="status__item">
                  {i > 0 && <span className={'status__dash' + (i <= 1 ? ' status__dash--on' : '')} />}
                  <span className={'chip ' + (i === 0 ? 'chip--done' : i === 1 ? 'chip--now' : 'chip--next')}>{label}</span>
                </span>
              ))}
            </div>
          </div>
        )}
        <h3 className="detail__label">
          {r.direction === 'sent' ? `Your message to ${first}` : `${first}’s message to you`}
        </h3>
        <p className="quote">{r.note}</p>
        {r.introTo && (
          <>
            <h3 className="detail__label">They want to meet</h3>
            <p className="quote">
              <strong>{r.introTo.full}</strong> <span className="badge badge--1">1ST</span>
              <br />
              {r.introTo.role}
            </p>
          </>
        )}
      </div>
      <footer className="detail__foot">
        <p className="foot__title">{title}</p>
        <p className="foot__sub">{text}</p>
        {!outcome && (
          <div className="foot__buttons">
            {r.direction === 'received' ? (
              <>
                <button className="small-btn small-btn--coral" type="button" onClick={() => onOutcome(r.kind === 'intro' ? 'forwarded' : 'accepted')}>
                  {r.kind === 'intro' ? `Forward to ${r.introTo!.name}` : 'Accept'}
                </button>
                <button className="small-btn small-btn--outline" type="button" onClick={() => onOutcome('declined')}>
                  Decline
                </button>
              </>
            ) : (
              <button className="small-btn small-btn--outline" type="button" onClick={() => onOutcome('withdrawn')}>
                Withdraw request
              </button>
            )}
          </div>
        )}
      </footer>
    </section>
  )
}

export function Messages({ flow, onHome, onMessages, onOpportunities }: Props) {
  const requestOpen = flow.stage === 'waiting' || flow.stage === 'forwarded'
  const [tab, setTab] = useState<Tab>(requestOpen ? 'requests' : 'messages')
  const [view, setView] = useState<'received' | 'sent'>('sent')
  // Requests: which one is open, and what you did with each.
  const [reqSel, setReqSel] = useState<string | null>(requestOpen ? 'morgan' : null)
  const [outcomes, setOutcomes] = useState<Record<string, Outcome>>({})
  const firstOf = (v: 'received' | 'sent') => (v === 'sent' && requestOpen ? 'morgan' : REQUESTS.find((r) => r.direction === v)!.id)
  const openReq = reqSel && (reqSel === 'morgan' ? view === 'sent' && requestOpen : REQUESTS.find((r) => r.id === reqSel)?.direction === view) ? reqSel : firstOf(view)
  // Which conversation is open. Morgan's chat (after he accepts) is 'morgan'.
  const [active, setActive] = useState<string>(flow.stage === 'accepted' ? 'morgan' : CONVERSATIONS[0].id)
  // Messages you type in the past conversations (kept only while the prototype is open).
  const [sentBy, setSentBy] = useState<Record<string, PastMessage[]>>({})

  // When Morgan accepts, the request turns into a conversation, so jump to it.
  useEffect(() => {
    if (flow.stage === 'accepted') {
      setTab('messages')
      setActive('morgan')
    }
  }, [flow.stage])

  const lastBlock = flow.blocks.at(-1)
  const preview = lastBlock ? lastBlock.lines.at(-1)! : ''

  return (
    <main className="messages">
      <NavBar onHome={onHome} onMessages={onMessages} onOpportunities={onOpportunities} />
      <div className="messages__left">
        <div className="tabs" role="tablist">
          {(['messages', 'requests'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              className={'tabs__tab' + (tab === t ? ' tabs__tab--on' : '')}
              onClick={() => setTab(t)}
            >
              {t === 'messages' ? 'Messages' : 'Requests'}
            </button>
          ))}
        </div>

        {tab === 'requests' ? (
          <>
            <div className="seg">
              {(['received', 'sent'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  className={'seg__btn' + (view === v ? ' seg__btn--on' : '')}
                  onClick={() => {
                    setView(v)
                    setReqSel(null)
                  }}
                >
                  {v === 'received' ? 'Received' : 'Sent'}
                </button>
              ))}
            </div>
            <Search />
            {(['network', 'intro', 'message'] as const).map((kind) => {
              const rows = REQUESTS.filter((r) => r.direction === view && r.kind === kind)
              const morgan = view === 'sent' && kind === 'intro' && requestOpen
              const count = rows.length + (morgan ? 1 : 0)
              if (count === 0) return null
              return (
                <div key={kind}>
                  <h4 className="group">
                    {KIND_LABEL[kind]} ({count})
                  </h4>
                  <div className="rows">
                    {morgan && (
                      <Row
                        initials="MT"
                        name="Morgan Tate"
                        sub={`Via Priya - ${flow.stage}`}
                        date="NOV 28"
                        selected={openReq === 'morgan'}
                        onClick={() => setReqSel('morgan')}
                      />
                    )}
                    {rows.map((r) => (
                      <Row
                        key={r.id}
                        initials={r.initials}
                        name={r.name}
                        sub={summary(r, outcomes[r.id]).sub}
                        date={r.date}
                        selected={openReq === r.id}
                        onClick={() => setReqSel(r.id)}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </>
        ) : (
          <>
            <Search />
            <div className="list">
              {flow.stage === 'accepted' && (
                <Row
                  initials="MT"
                  name="Morgan Tate"
                  sub={preview}
                  date="DEC 2"
                  selected={active === 'morgan'}
                  onClick={() => setActive('morgan')}
                />
              )}
              {CONVERSATIONS.map((c) => {
                const mine = sentBy[c.id]?.at(-1)
                const last = c.days.at(-1)!.messages.at(-1)!
                return (
                  <Row
                    key={c.id}
                    initials={c.initials}
                    name={c.name}
                    sub={mine ? mine.text : last.text}
                    date={c.date}
                    selected={active === c.id}
                    onClick={() => setActive(c.id)}
                  />
                )
              })}
            </div>
          </>
        )}
      </div>

      {tab === 'requests' && openReq === 'morgan' && <RequestDetail flow={flow} />}
      {tab === 'requests' &&
        REQUESTS.filter((r) => r.id === openReq).map((r) => (
          <RequestPanel
            key={r.id}
            r={r}
            outcome={outcomes[r.id]}
            onOutcome={(o) => setOutcomes((m) => ({ ...m, [r.id]: o }))}
          />
        ))}
      {tab === 'messages' && active === 'morgan' && flow.stage === 'accepted' && <Chat flow={flow} />}
      {tab === 'messages' &&
        CONVERSATIONS.filter((c) => c.id === active).map((c) => (
          <PastChat
            key={c.id}
            conversation={c}
            sent={sentBy[c.id] ?? []}
            onSend={(text) =>
              setSentBy((s) => ({
                ...s,
                [c.id]: [...(s[c.id] ?? []), { from: 'me', text, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }],
              }))
            }
          />
        ))}
    </main>
  )
}
