import { CompanyAvatar } from '../components/CompanyAvatar'
import { NavBar } from '../components/NavBar'
import { companyProfiles } from '../data/companyProfiles'
import { initials, jobs, postedLabel } from '../data/jobs'
import { companies, edges, people } from '../data/network'
import './CompanyPage.css'

interface Props {
  companyId: string
  onBack: () => void
  onOpenJob: (jobId: string, company: string) => void
  onHome: () => void
  onMessages: () => void
  onOpportunities: () => void
}

const firstDegree = new Map(people.filter((p) => p.degree === 1).map((p) => [p.id, p]))

export function CompanyPage({ companyId, onBack, onOpenJob, onHome, onMessages, onOpportunities }: Props) {
  const company = companies.find((c) => c.id === companyId)!
  const profile = companyProfiles[companyId]
  const [size, ...tags] = profile.tags
  const openings = jobs.filter((j) => j.companyId === companyId)
  const connections = edges
    .filter((e) => e.kind === 'company' && (e.from === companyId || e.to === companyId))
    .map((e) => firstDegree.get(e.from === companyId ? e.to : e.from))
    .filter((p) => p !== undefined)

  return (
    <main className="cpage">
      <NavBar onHome={onHome} onMessages={onMessages} onOpportunities={onOpportunities} />
      <article className="cpage__card">
        <button className="cpage__back" type="button" aria-label="Back" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" shapeRendering="crispEdges" fill="currentColor">
            <rect x="12" y="2" width="3" height="3" />
            <rect x="9" y="5" width="3" height="3" />
            <rect x="6" y="8" width="3" height="3" />
            <rect x="3" y="11" width="3" height="3" />
            <rect x="6" y="14" width="3" height="3" />
            <rect x="9" y="17" width="3" height="3" />
            <rect x="12" y="20" width="3" height="3" />
          </svg>
        </button>

        <div className={`cpage__banner cpage__banner--${companyId}`} aria-hidden="true">
          <div className="cpage__shot cpage__shot--a" />
          <i className="cpage__dot" />
          <div className="cpage__shot cpage__shot--b" />
          <i className="cpage__dot" />
          <div className="cpage__shot cpage__shot--c" />
        </div>

        <div className="cpage__head">
          <CompanyAvatar companyId={companyId} name={company.name} size={63} />
          <div className="cpage__title">
            <h1>{company.name}</h1>
            <p>{profile.summary}</p>
          </div>
          <div className="cpage__actions">
            <button className="cpage__contact" type="button">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75">
                <rect x="1.5" y="3.5" width="15" height="11" />
                <path d="M2 4.5l7 5.5 7-5.5" />
              </svg>
              Contact
            </button>
            <span className="cpage__in" aria-label="LinkedIn">in</span>
          </div>
        </div>

        <div className="cpage__chips">
          <span className="cpage__size">{size}</span>
          {tags.map((t) => (
            <span key={t} className="cpage__tag">
              {t}
            </span>
          ))}
        </div>

        {connections.length > 0 && (
          <section className="cpage__section">
            <h2>1st degree connections</h2>
            <div className="cpage__people">
              {connections.map((p) => (
                <div key={p.id} className="cpage__person">
                  <div className="cpage__avatar">{initials(p.name)}</div>
                  <span className="degree-badge degree-badge--1">{p.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="cpage__section">
          <h2>About</h2>
          <p className="cpage__about">{profile.about}</p>
        </section>

        <section className="cpage__section">
          <h2>Recent job openings</h2>
          {openings.length === 0 ? (
            <p className="cpage__about">{company.name} has no open roles right now.</p>
          ) : (
            <div className="cpage__jobs">
              {openings.map((j) => (
                <button key={j.id} type="button" className="jobcard" onClick={() => onOpenJob(j.id, company.name)}>
                  <CompanyAvatar companyId={j.companyId} name={j.company} size={34} />
                  <span className="jobcard__body">
                    <span className="jobcard__title">{j.title}</span>
                    <span className="jobcard__company">{j.company}</span>
                    <span className="jobcard__meta">
                      <span>{j.city}</span>
                      <span>{j.mode}</span>
                      <span>{j.type}</span>
                    </span>
                  </span>
                  <span className="jobcard__date">{postedLabel(j.postedDaysAgo)}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </article>
    </main>
  )
}
