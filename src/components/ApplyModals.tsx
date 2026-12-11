import { useState } from 'react'
import { Frame } from './IntroModals'
import './ApplyModals.css'

interface GoProps {
  title: string
  url: string
  before: string
  /** Optional "also ask…" checkbox. */
  also?: string
  cta: string
  onClose: () => void
  onContinue: (alsoChecked: boolean) => void
}

// "Apply on X's site" / "Join on X's site": says where you're going before you leave Ourbit.
export function GoModal({ title, url, before, also, cta, onClose, onContinue }: GoProps) {
  const [checked, setChecked] = useState(true)
  return (
    <Frame title={title} onClose={onClose}>
      <h3 className="am__label">Where this goes</h3>
      <p className="am__box">{url}</p>
      <h3 className="am__label">Before you go</h3>
      <p className="am__box">{before}</p>
      {also && (
        <label className="am__check">
          <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
          <span className={`am__tick${checked ? ' am__tick--on' : ''}`} aria-hidden="true">{checked && <i />}</span>
          {also}
        </label>
      )}
      <button className="modal__cta" type="button" onClick={() => onContinue(also ? checked : false)}>
        {cta}
      </button>
    </Frame>
  )
}

interface SentProps {
  title: string
  next: string
  extraLabel: string
  extra: string
  cta: string
  onClose: () => void
}

// Shown after sending a referral or intro request to Priya.
export function SentModal({ title, next, extraLabel, extra, cta, onClose }: SentProps) {
  return (
    <Frame title={title} onClose={onClose}>
      <h3 className="am__label">What happens next</h3>
      <p className="am__box">{next}</p>
      <h3 className="am__label">{extraLabel}</h3>
      <p className="am__box">{extra}</p>
      <button className="modal__cta" type="button" onClick={onClose}>
        {cta}
      </button>
    </Frame>
  )
}
