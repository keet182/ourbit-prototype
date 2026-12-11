import logo from '../assets/logo.svg'
import searchIcon from '../assets/search.svg'
import { PixelIcon } from './PixelIcon'
import './NavBar.css'

// The logo goes Home, Opportunities opens jobs and the message icon opens Messages. Everything else is not wired up yet.
export function NavBar({
  onHome,
  onMessages,
  onOpportunities,
  active = false,
}: {
  onHome: () => void
  onMessages: () => void
  onOpportunities: () => void
  /** Underline Opportunities when that screen is open. */
  active?: boolean
}) {
  return (
    <header className="nav">
      <div className="nav__left">
        <button type="button" aria-label="Home" onClick={onHome} style={{ cursor: 'pointer' }}>
          <img className="nav__logo" src={logo} alt="Ourbit" width={70} height={54.93} />
        </button>
        <button className="nav__search" type="button">
          <img src={searchIcon} alt="" width={21} height={21} />
          <span>Find Connections</span>
        </button>
      </div>
      <nav className="nav__right">
        <button className={`nav__tab${active ? ' nav__tab--on' : ''}`} type="button" onClick={onOpportunities}>
          Opportunities
        </button>
        <button className="nav__icon" type="button" aria-label="Messages" onClick={onMessages}>
          <PixelIcon name="message" size={31.5} />
        </button>
        <button className="nav__icon" type="button" aria-label="Notifications">
          <PixelIcon name="bell" size={31.5} />
        </button>
        <button className="nav__icon" type="button" aria-label="Profile">
          <PixelIcon name="avatar" size={31.5} />
        </button>
      </nav>
    </header>
  )
}
