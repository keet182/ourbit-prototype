import { usePanelPosition } from './usePanelPosition'
import { CompanyAvatar } from './CompanyAvatar'
import closeIcon from '../assets/close.svg'
import { companyProfiles } from '../data/companyProfiles'
import { edges, people, type Company } from '../data/network'
import './ProfilePanel.css'

interface Props {
  company: Company
  onClose: () => void
  onViewProfile: () => void
  onLearnMore: () => void
}

const firstDegree = new Map(people.filter((p) => p.degree === 1).map((p) => [p.id, p]))

export function CompanyPanel({ company, onClose, onViewProfile, onLearnMore }: Props) {
  const profile = companyProfiles[company.id]
  const ref = usePanelPosition(company.id, 8 / 7)
  // 1st-degree people the map connects to this company.
  const connections = edges
    .filter((e) => e.kind === 'company' && (e.from === company.id || e.to === company.id))
    .map((e) => firstDegree.get(e.from === company.id ? e.to : e.from))
    .filter((p) => p !== undefined)

  return (
    <section ref={ref} className="profile profile--company" role="dialog" aria-label={`${company.name}'s profile`}>
      <div className="profile__top">
        <div className="profile__identity">
          <CompanyAvatar companyId={company.id} name={company.name} size={63} />
          <div className="profile__name-block">
            <h2 className="profile__name">{company.name}</h2>
            <p className="profile__role">{profile.summary}</p>
          </div>
        </div>
        <button className="profile__close" type="button" aria-label="Close profile" onClick={onClose}>
          <img src={closeIcon} alt="" width={21} height={21} />
        </button>
      </div>

      {profile.lookingFor.length > 0 && (
        <div className="profile__section">
          <p className="profile__micro-label">Looking for</p>
          <div className="profile__tags">
            {profile.lookingFor.map((role) => (
              <span key={role} className="tag-chip">
                {role}
              </span>
            ))}
          </div>
        </div>
      )}

      {connections.length > 0 && (
        <div className="profile__section">
          <h3 className="profile__label">1st degree connections</h3>
          <div className="profile__tags">
            {connections.map((p) => (
              <span key={p.id} className="degree-badge degree-badge--1">
                {p.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="profile__section">
        <h3 className="profile__label">Tags</h3>
        <div className="profile__tags">
          {profile.tags.map((t) => (
            <span key={t} className="tag-chip">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="profile__section">
        <h3 className="profile__label">Projects</h3>
        <div className="profile__portfolio">
          {profile.projects.map((name, i) => (
            <figure key={i} className="project">
              <div className="thumb" />
              <figcaption className="profile__micro-label">{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="profile__buttons">
        <button className="btn btn--dark" type="button" onClick={onViewProfile}>
          View Profile
        </button>
        <button className="btn btn--light" type="button" onClick={onLearnMore}>
          Learn more
        </button>
      </div>
    </section>
  )
}
