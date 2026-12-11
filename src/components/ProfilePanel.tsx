import closeIcon from '../assets/close.svg'
import mugIcon from '../assets/mug.svg'
import connectorThick from '../assets/path-connector-thick.svg'
import connectorThin from '../assets/path-connector-thin.svg'
import shareIcon from '../assets/share.svg'
import { people, type Person } from '../data/network'
import { myProfile, profiles, type Offering, type Seeking } from '../data/profiles'
import { PixelIcon } from './PixelIcon'
import { usePanelPosition } from './usePanelPosition'
import './ProfilePanel.css'

interface Props {
  /** The person to show. Leave out to show your own profile (the You node). */
  person?: Person
  onClose: () => void
  /** Ask-for-intro request state, only used for the person the intro is addressed to. */
  intro?: { pending: boolean; onAdd: () => void; onAsk: () => void; onWithdraw: () => void; onMessage: () => void }
}

const DEGREE_LABEL = { 1: '1ST', 2: '2ND', 3: '3RD' } as const

const OFFERING: Record<Offering, { label: string; className: string }> = {
  coffee: { label: 'Coffee chats', className: 'chip-icon--coffee' },
  portfolio: { label: 'Portfolio reviews', className: 'chip-icon--portfolio' },
}
const SEEKING: Record<Seeking, { label: string; className: string }> = {
  work: { label: 'Open to work', className: 'chip-icon--work' },
  mentorship: { label: 'Mentorship', className: 'chip-icon--mentorship' },
}

const toTitleCase = (s: string) => s.replace(/\b[a-z]/g, (c) => c.toUpperCase())
const people_by_id = new Map(people.map((p) => [p.id, p]))

/** you -> ... -> person, following each profile's `via` (mutual connection). */
function connectionPath(person: Person): Person[] {
  if (person.degree === 1) return [person]
  const chain: Person[] = [person]
  let via = profiles[person.id].via
  while (via) {
    const next = people_by_id.get(via)!
    chain.unshift(next)
    via = profiles[next.id].via
  }
  return chain
}

export function ProfilePanel({ person, onClose, intro }: Props) {
  const profile = person ? profiles[person.id] : myProfile
  const ref = usePanelPosition(person ? person.id : 'you')
  const [first, ...rest] = profile.fullName.split(' ')
  const initials = first[0] + (rest.at(-1)?.[0] ?? '')
  const path = person ? connectionPath(person) : []

  return (
    <section ref={ref} className={person ? 'profile' : 'profile profile--me'} role="dialog" aria-label={`${profile.fullName}'s profile`}>
      <div className="profile__top">
        <div className="profile__header">
          <div className="profile__identity">
            <div className="profile__avatar">{initials}</div>
            <div className="profile__name-block">
              <h2 className="profile__name">{profile.fullName}</h2>
              <p className="profile__role">
                {profile.headline ?? `${toTitleCase(person!.title)} @ ${profile.employer}`}
              </p>
            </div>
            <div className="profile__passport-row">
              <button className="profile__passport" type="button">
                <PixelIcon name="book-open" size={12.25} />
                <span>View passport</span>
              </button>
              <button className="profile__share" type="button" aria-label="Share profile">
                <img src={shareIcon} alt="" width={21} height={21} />
              </button>
            </div>
          </div>

          <div className="profile__openness">
            {profile.offering.length > 0 && (
              <div className="profile__openness-group">
                <p className="profile__micro-label">Offering</p>
                <div className="profile__chip-icons">
                  {profile.offering.map((o) => (
                    <span
                      key={o}
                      className={`chip-icon ${OFFERING[o].className}`}
                      title={OFFERING[o].label}
                      role="img"
                      aria-label={OFFERING[o].label}
                    >
                      {o === 'coffee' ? (
                        <img src={mugIcon} alt="" width={15.75} height={15.75} />
                      ) : (
                        <PixelIcon name="file" size={15.75} />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {profile.seeking.length > 0 && (
              <div className="profile__openness-group">
                <p className="profile__micro-label">Seeking</p>
                <div className="profile__chip-icons">
                  {profile.seeking.map((s) => (
                    <span
                      key={s}
                      className={`chip-icon ${SEEKING[s].className}`}
                      title={SEEKING[s].label}
                      role="img"
                      aria-label={SEEKING[s].label}
                    >
                      <PixelIcon name={s === 'work' ? 'job' : 'teach'} size={15.75} />
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <button className="profile__close" type="button" aria-label="Close profile" onClick={onClose}>
          <img src={closeIcon} alt="" width={21} height={21} />
        </button>
      </div>

      {person ? (
      <div className="profile__section">
        <h3 className="profile__label profile__label--path">
          How you’re connected / <b>{DEGREE_LABEL[person.degree]}</b>
        </h3>
        <div className="profile__path">
          <span className="path-chip">You</span>
          {path.map((p, i) => (
            <span key={p.id} className="path-step">
              <img src={i === 0 ? connectorThick : connectorThin} alt="" width={17.5} height={7} />
              <span className={`degree-badge degree-badge--${p.degree}`}>{p.name.split(' ')[0]}</span>
            </span>
          ))}
        </div>
      </div>
      ) : (
        <div className="profile__section">
          <h3 className="profile__label">Visibility</h3>
          {/* Not interactive yet: shows the profile as public. */}
          <div className="profile__visibility">
            <span className="toggle" role="switch" aria-checked="true" aria-label="Profile visibility">
              <span className="toggle__knob" />
            </span>
            <span>Public</span>
          </div>
        </div>
      )}

      <div className="profile__section">
        <h3 className="profile__label">{person ? 'Tags' : 'My tags'}</h3>
        <div className="profile__tags">
          {profile.tags.map((t) => (
            <span key={t} className="tag-chip">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="profile__section">
        <h3 className="profile__label">Portfolio</h3>
        <div className="profile__portfolio">
          {[0, 1, 2].map((i) => (
            <div key={i} className="thumb" />
          ))}
        </div>
      </div>

      {/* Not wired up yet. Yourself: Edit/Share. 1st degree can be messaged; everyone else gets the network actions. */}
      <div className="profile__buttons">
        {!person ? (
          <>
            <button className="btn btn--dark" type="button">
              Edit Profile
            </button>
            <button className="btn btn--light btn--icon" type="button">
              <img src={shareIcon} alt="" width={21} height={21} />
              Share
            </button>
          </>
        ) : person.degree === 1 ? (
          <button className="btn btn--dark" type="button" onClick={intro?.onMessage}>
            Message
          </button>
        ) : intro?.pending ? (
          <>
            <button className="btn btn--light btn--pending" type="button" disabled>
              Request pending
            </button>
            <button className="btn btn--outline" type="button" onClick={intro.onWithdraw}>
              Withdraw request
            </button>
          </>
        ) : (
          <>
            <button className="btn btn--dark" type="button" onClick={intro?.onAdd}>
              Add to network
            </button>
            <button className="btn btn--light" type="button" onClick={intro?.onAsk}>
              Ask for intro
            </button>
          </>
        )}
      </div>
    </section>
  )
}
