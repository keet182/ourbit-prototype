import { useEffect, useMemo, useRef, useState } from 'react'
import { CompanyAvatar } from '../components/CompanyAvatar'
import { GoModal, SentModal } from '../components/ApplyModals'
import { NavBar } from '../components/NavBar'
import { PixelIcon } from '../components/PixelIcon'
import chevron from '../assets/chevron-down.svg'
import closeIcon from '../assets/close.svg'
import searchIcon from '../assets/search.svg'
import {
  COUNTRIES,
  INDUSTRIES,
  JOB_TYPES,
  LEVELS,
  PAY,
  PROJECT_TYPES,
  WORK_MODES,
  jobs,
  possessive,
  postedLabel,
  projects,
} from '../data/jobs'
import { edges, people } from '../data/network'
import './Jobs.css'

type Tab = 'jobs' | 'projects'

interface Props {
  initialQuery: string
  initialJobId: string | null
  onViewCompany: (companyId: string) => void
  onHome: () => void
  onMessages: () => void
  onOpportunities: () => void
}

// One shape for both tabs, so the list and detail panel are written once.
interface Listing {
  id: string
  title: string
  company: string
  companyId?: string
  tags: string[]
  posted: number
  text: string
  attrs: Record<string, string>
  about: readonly string[]
  /** Heading + people chips under the title (1st-degree connections, or the project team). */
  peopleHeading: string
  people: { name: string; degree: 1 | 2 }[]
  /** Details shown only in the detail panel. */
  extra: string[]
}

const firstDegree = new Map(people.filter((p) => p.degree === 1).map((p) => [p.id, p]))
const connectionsAt = (companyId?: string) =>
  companyId
    ? edges
        .filter((e) => e.kind === 'company' && (e.from === companyId || e.to === companyId))
        .map((e) => firstDegree.get(e.from === companyId ? e.to : e.from))
        .filter((p) => p !== undefined)
    : []

const jobListings: Listing[] = jobs.map((j) => ({
  id: j.id,
  title: j.title,
  company: j.company,
  companyId: j.companyId,
  tags: [j.city, j.mode, j.type],
  posted: j.postedDaysAgo,
  text: `${j.title} ${j.company} ${j.city} ${j.industry}`,
  attrs: { Industry: j.industry, 'Job type': j.type, Country: j.country, 'Work mode': j.mode, Level: j.level },
  about: j.about,
  peopleHeading: `1st degree connections at ${j.company.split(' ')[0]}`,
  people: connectionsAt(j.companyId).map((p) => ({ name: p.name, degree: 1 as const })),
  extra: [j.level, j.salary],
}))

const projectListings: Listing[] = projects.map((p) => ({
  id: p.id,
  title: p.title,
  company: p.company,
  companyId: p.companyId,
  tags: [p.field, p.type, p.pay],
  posted: p.postedDaysAgo,
  text: `${p.title} ${p.company} ${p.field} ${p.industry}`,
  attrs: { Industry: p.industry, 'Project type': p.type, Country: p.country, Pay: p.pay },
  about: p.about,
  peopleHeading: `Team (${p.team.length})`,
  people: p.team,
  extra: [],
}))

const FILTERS: Record<Tab, { label: string; options: readonly string[] }[]> = {
  jobs: [
    { label: 'Industry', options: INDUSTRIES },
    { label: 'Job type', options: JOB_TYPES },
    { label: 'Country', options: COUNTRIES },
    { label: 'Work mode', options: WORK_MODES },
    { label: 'Level', options: LEVELS },
  ],
  projects: [
    { label: 'Industry', options: INDUSTRIES },
    { label: 'Project type', options: PROJECT_TYPES },
    { label: 'Country', options: COUNTRIES },
    { label: 'Pay', options: PAY },
  ],
}

const POSTED = [
  { label: 'Any time', days: Infinity },
  { label: 'Past 24 hours', days: 1 },
  { label: 'Past week', days: 7 },
  { label: 'Past month', days: 30 },
]

// A dropdown with a list of checkboxes. Nothing checked = no filter.
function Dropdown({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string
  options: readonly string[]
  selected: ReadonlySet<string>
  onToggle: (o: string) => void
}) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div className="dd" ref={box}>
      <button
        type="button"
        className={`dd__btn${selected.size ? ' dd__btn--on' : ''}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {label}
        {selected.size > 0 && <span className="dd__count">{selected.size}</span>}
        <img src={chevron} alt="" width={21} height={21} />
      </button>
      {open && (
        <div className="dd__menu" role="group" aria-label={label}>
          {options.map((o) => (
            <label key={o} className="dd__opt">
              <input type="checkbox" checked={selected.has(o)} onChange={() => onToggle(o)} />
              <PixelIcon name={selected.has(o) ? 'checkbox-on' : 'checkbox'} size={21} />
              {o}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

const toggled = (set: ReadonlySet<string>, v: string) => {
  const next = new Set(set)
  if (next.has(v)) next.delete(v)
  else next.add(v)
  return next
}

type Modal =
  | { kind: 'go'; id: string }
  | { kind: 'sent'; id: string }
  | null

export function Jobs({ initialQuery, initialJobId, onViewCompany, onHome, onMessages, onOpportunities }: Props) {
  const [tab, setTab] = useState<Tab>('jobs')
  // Each tab keeps its own search, filters and saved list.
  const [query, setQuery] = useState({ jobs: initialQuery, projects: '' })
  const [checked, setChecked] = useState<Record<string, ReadonlySet<string>>>({})
  const [posted, setPosted] = useState({ jobs: 0, projects: 0 })
  const [savedOnly, setSavedOnly] = useState({ jobs: false, projects: false })
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set())
  const [done, setDone] = useState<ReadonlySet<string>>(new Set()) // applied jobs and joined projects
  const [selected, setSelected] = useState<Record<Tab, string | null>>({ jobs: initialJobId, projects: null })
  const [showAll, setShowAll] = useState(false)
  const [modal, setModal] = useState<Modal>(null)

  const listings = tab === 'jobs' ? jobListings : projectListings
  const filters = FILTERS[tab]
  const q = query[tab].trim().toLowerCase()
  const key = (label: string) => `${tab}:${label}`

  const results = useMemo(
    () =>
      listings
        .filter(
          (l) =>
            (!q || l.text.toLowerCase().includes(q)) &&
            FILTERS[tab].every((f) => {
              const set = checked[`${tab}:${f.label}`]
              return !set?.size || set.has(l.attrs[f.label])
            }) &&
            l.posted <= POSTED[posted[tab]].days &&
            (!savedOnly[tab] || saved.has(l.id)),
        )
        .sort((a, b) => a.posted - b.posted),
    [listings, q, tab, checked, posted, savedOnly, saved],
  )

  // Show the picked item if it is still in the results, otherwise the first one.
  const item = results.find((l) => l.id === selected[tab]) ?? results[0]
  const filtersOn =
    q !== '' || savedOnly[tab] || posted[tab] > 0 || filters.some((f) => (checked[key(f.label)]?.size ?? 0) > 0)

  const clear = () => {
    setQuery((s) => ({ ...s, [tab]: '' }))
    setPosted((s) => ({ ...s, [tab]: 0 }))
    setSavedOnly((s) => ({ ...s, [tab]: false }))
    setChecked((s) => {
      const next = { ...s }
      filters.forEach((f) => delete next[key(f.label)])
      return next
    })
  }

  const switchTab = (t: Tab) => {
    setTab(t)
    setShowAll(false)
  }

  const word = tab === 'jobs' ? 'job' : 'project'
  const shown = item ? (showAll ? item.people : item.people.slice(0, 2)) : []
  const modalItem = modal ? listings.find((l) => l.id === modal.id) : undefined
  const modalProject = tab === 'projects' ? projects.find((p) => p.id === modal?.id) : undefined
  const modalFriend = modalItem?.people.find((p) => p.degree === 1)?.name

  return (
    <main className="jobs">
      <NavBar onHome={onHome} onMessages={onMessages} onOpportunities={onOpportunities} active />

      <div className="jobs__top">
        <div className="jobs__tabs">
          <button
            type="button"
            className={`jobs__tab${tab === 'projects' ? ' jobs__tab--on' : ''}`}
            aria-current={tab === 'projects' ? 'page' : undefined}
            onClick={() => switchTab('projects')}
          >
            Projects
          </button>
          <button
            type="button"
            className={`jobs__tab${tab === 'jobs' ? ' jobs__tab--on' : ''}`}
            aria-current={tab === 'jobs' ? 'page' : undefined}
            onClick={() => switchTab('jobs')}
          >
            Jobs
          </button>
        </div>
        <div className="jobs__top-right">
          <button
            type="button"
            className={`jobs__saved${savedOnly[tab] ? ' jobs__saved--on' : ''}`}
            aria-pressed={savedOnly[tab]}
            onClick={() => setSavedOnly((s) => ({ ...s, [tab]: !s[tab] }))}
          >
            <Bookmark filled={savedOnly[tab]} />
            Saved
          </button>
          <button type="button" className="jobs__add">
            {tab === 'jobs' ? '+ Add a job' : '+ Create a Project'}
          </button>
        </div>
      </div>

      <div className="jobs__filters">
        <label className="jobs__search">
          <img src={searchIcon} alt="" width={21} height={21} />
          <input
            value={query[tab]}
            onChange={(e) => setQuery((s) => ({ ...s, [tab]: e.target.value }))}
            placeholder={tab === 'jobs' ? 'Search jobs or companies' : 'Search projects'}
            aria-label={`Search ${tab}`}
          />
          {query[tab] && (
            <button
              type="button"
              className="jobs__search-clear"
              aria-label="Clear search"
              onClick={() => setQuery((s) => ({ ...s, [tab]: '' }))}
            >
              <img src={closeIcon} alt="" width={21} height={21} style={{ filter: 'invert(1)' }} />
            </button>
          )}
        </label>
        {filters.map((f) => (
          <Dropdown
            key={key(f.label)}
            label={f.label}
            options={f.options}
            selected={checked[key(f.label)] ?? new Set()}
            onToggle={(o) => setChecked((s) => ({ ...s, [key(f.label)]: toggled(s[key(f.label)] ?? new Set(), o) }))}
          />
        ))}
        <label className="jobs__posted">
          <select
            value={posted[tab]}
            onChange={(e) => setPosted((s) => ({ ...s, [tab]: Number(e.target.value) }))}
            aria-label="Date posted"
          >
            {POSTED.map((p, i) => (
              <option key={p.label} value={i}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="jobs__count">
        {results.length} {results.length === 1 ? word : `${word}s`}
        {filtersOn && (
          <button type="button" className="jobs__clear" onClick={clear}>
            Clear all
          </button>
        )}
      </p>

      <div className="jobs__body">
        <ul className="jobs__list">
          {results.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                className={`jcard${item?.id === l.id ? ' jcard--on' : ''}`}
                onClick={() => {
                  setSelected((s) => ({ ...s, [tab]: l.id }))
                  setShowAll(false)
                }}
              >
                <CompanyAvatar companyId={l.companyId} name={l.company} size={35} />
                <span className="jcard__body">
                  <span className="jcard__title">{l.title}</span>
                  <span className="jcard__company">{l.company}</span>
                  <span className="jcard__meta">
                    {l.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>
                <span className="jcard__date">{postedLabel(l.posted)}</span>
              </button>
            </li>
          ))}
        </ul>

        {item ? (
          <article className="jdetail">
            <header className="jdetail__head">
              <CompanyAvatar companyId={item.companyId} name={item.company} size={63} />
              <div className="jdetail__title">
                <h1>{item.title}</h1>
                <p>{item.company}</p>
                <div className="jdetail__meta">
                  {[...item.tags, ...item.extra.filter((x) => !item.tags.includes(x))].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="jdetail__actions">
                <button
                  type="button"
                  className="jdetail__save"
                  aria-label={saved.has(item.id) ? `Remove from saved` : `Save ${word}`}
                  aria-pressed={saved.has(item.id)}
                  onClick={() => setSaved(toggled(saved, item.id))}
                >
                  <Bookmark filled={saved.has(item.id)} dark />
                </button>
                <button
                  type="button"
                  className={`jdetail__apply${done.has(item.id) ? ' jdetail__apply--done' : ''}`}
                  disabled={done.has(item.id)}
                  onClick={() => setModal({ kind: 'go', id: item.id })}
                >
                  {done.has(item.id) ? (tab === 'jobs' ? 'Applied' : 'Joined') : tab === 'jobs' ? 'Apply' : 'Join'}
                </button>
              </div>
            </header>

            {item.people.length > 0 && (
              <section className="jdetail__people">
                <h2>{item.peopleHeading}</h2>
                <div className="jdetail__chips">
                  {shown.map((p) => (
                    <span key={p.name} className={`degree-badge degree-badge--${p.degree}`}>
                      {p.name}
                    </span>
                  ))}
                  {tab === 'projects' && item.people.length > 2 && (
                    <button type="button" className="jdetail__all" onClick={() => setShowAll((s) => !s)}>
                      {showAll ? 'Show less' : 'View all'}
                    </button>
                  )}
                  {tab === 'jobs' && item.companyId && (
                    <button type="button" className="jdetail__all" onClick={() => onViewCompany(item.companyId!)}>
                      View all
                    </button>
                  )}
                </div>
              </section>
            )}
            {item.people.length === 0 && item.companyId && (
              <section className="jdetail__people">
                <button type="button" className="jdetail__all" onClick={() => onViewCompany(item.companyId!)}>
                  View company
                </button>
              </section>
            )}

            <section className="jdetail__about">
              <h2>{tab === 'jobs' ? 'About the job' : 'About the project'}</h2>
              {item.about.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </section>
          </article>
        ) : (
          <div className="jdetail jdetail--empty">
            <h2>No {word}s match</h2>
            <p>Try removing a filter or searching for something else.</p>
            {filtersOn && (
              <button type="button" className="jdetail__apply" onClick={clear}>
                Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {modal?.kind === 'go' && modalItem && tab === 'jobs' && (
        <GoModal
          title={`Apply on ${possessive(modalItem.company)} site`}
          url={`${slug(modalItem.company)}.com/careers/${slug(modalItem.title, '-')}`}
          before={`${modalItem.company.split(' ')[0]} takes applications on its own site, so Ourbit opens it in a new tab. Your portfolio and note go there.`}
          also={
            modalFriend
              ? `Also message ${modalFriend}, my 1st degree connection at ${modalItem.company.split(' ')[0]}, to ask for a referral.`
              : undefined
          }
          cta={`Continue to ${modalItem.company}`}
          onClose={() => setModal(null)}
          onContinue={(also) => {
            setDone((d) => toggled(d, modalItem.id))
            setModal(also ? { kind: 'sent', id: modalItem.id } : null)
          }}
        />
      )}
      {modal?.kind === 'go' && modalItem && modalProject && (
        <GoModal
          title={`Join on ${possessive(modalItem.company)} site`}
          url={modalProject.url}
          before={`${modalProject.short} takes sign-ups on ${possessive(modalItem.company.split(' ')[0])} own page, so Ourbit opens it in a new tab.`}
          also={
            modalProject.introVia && modalProject.lead
              ? `Also ask ${modalProject.introVia} to introduce me to ${modalProject.lead}, the project lead.`
              : undefined
          }
          cta="Continue to project page"
          onClose={() => setModal(null)}
          onContinue={(also) => {
            setDone((d) => toggled(d, modalItem.id))
            setModal(also ? { kind: 'sent', id: modalItem.id } : null)
          }}
        />
      )}
      {modal?.kind === 'sent' && modalItem && tab === 'jobs' && (
        <SentModal
          title={`Referral request sent to ${modalFriend}`}
          next={`${modalFriend} will see your message in Messages. ${modalItem.company.split(' ')[0]}’s careers page is open in a new tab, so you can finish applying there.`}
          extraLabel="Tip"
          extra={`Mention ${modalFriend} when you apply so ${modalItem.company.split(' ')[0]} can match your referral.`}
          cta="Back to jobs"
          onClose={() => setModal(null)}
        />
      )}
      {modal?.kind === 'sent' && modalItem && modalProject && (
        <SentModal
          title={`Intro request sent to ${modalProject.introVia}`}
          next={`${modalProject.introVia} will forward your note to ${modalProject.lead}. You’ll see it under Requests > Sent.`}
          extraLabel="Meanwhile"
          extra="The project page is open in a new tab, so you can sign up there too."
          cta="Back to projects"
          onClose={() => setModal(null)}
        />
      )}
    </main>
  )
}

// "Northwind Labs" -> "northwindlabs"; with a separator, "Junior product designer" -> "junior-product-designer".
function slug(text: string, sep = '') {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, sep).replace(/^-|-$/g, '')
}

function Bookmark({ filled, dark }: { filled: boolean; dark?: boolean }) {
  return (
    <svg width="21" height="21" viewBox="0 0 21 21" shapeRendering="crispEdges" aria-hidden="true">
      <path
        d="M5 2.5h11v16.5l-5.5-4.5L5 19z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
        style={{ color: dark ? 'var(--navy)' : 'var(--cream)' }}
      />
    </svg>
  )
}
