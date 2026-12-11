import closeIcon from '../assets/close.svg'
import './NotificationBanner.css'

interface Props {
  title: string
  body: string
  action: string
  onAction: () => void
  onClose: () => void
}

/** Pops in at the top right under the nav; App removes it again after a few seconds. */
export function NotificationBanner({ title, body, action, onAction, onClose }: Props) {
  return (
    <aside className="banner" role="status" aria-live="polite">
      <div className="banner__avatar">MT</div>
      <div className="banner__text">
        <p className="banner__title">{title}</p>
        <p className="banner__body">{body}</p>
        <button className="banner__action" type="button" onClick={onAction}>
          {action}
        </button>
      </div>
      <button className="banner__close" type="button" aria-label="Dismiss" onClick={onClose}>
        <img src={closeIcon} alt="" width={17.5} height={17.5} />
      </button>
    </aside>
  )
}
