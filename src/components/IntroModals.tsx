import { useState } from 'react'
import closeIcon from '../assets/close.svg'
import shareIcon from '../assets/share.svg'
import { NOTE_TO_MORGAN, NOTE_TO_PRIYA } from '../data/introScript'
import './IntroModals.css'

export function Frame({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="dim">
      <section className="modal" role="dialog" aria-label={title}>
        <header className="modal__head">
          <h2 className="modal__title">{title}</h2>
          <button className="modal__close" type="button" aria-label="Close" onClick={onClose}>
            <img src={closeIcon} alt="" width={21} height={21} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}

export function AskIntroModal({ onClose, onSend }: { onClose: () => void; onSend: () => void }) {
  return (
    <Frame title="Ask Priya to introduce you to Morgan" onClose={onClose}>
      <h3 className="modal__label">Your message to Priya</h3>
      <p className="quote">{NOTE_TO_PRIYA}</p>
      <h3 className="modal__label">Your message to Morgan</h3>
      <p className="quote">{NOTE_TO_MORGAN}</p>
      <button className="modal__cta" type="button" onClick={onSend}>
        Send to Priya
      </button>
    </Frame>
  )
}

export function IntroSentModal({ onClose, onView }: { onClose: () => void; onView: () => void }) {
  return (
    <Frame title="Your message has been sent!" onClose={onClose}>
      <p className="modal__body">
        Priya sees your message first. If she&rsquo;s up for it, she&rsquo;ll pass your message to Morgan. We&rsquo;ll tell
        you when she does.
      </p>
      <button className="modal__cta" type="button" onClick={onView}>
        View request
      </button>
    </Frame>
  )
}

export function AddToNetworkModal({ onClose, onSend }: { onClose: () => void; onSend: (note: string) => void }) {
  const [note, setNote] = useState('')
  return (
    <div className="dim">
      <section className="modal modal--add" role="dialog" aria-label="Add Morgan Tate to your network">
        <div className="add__top">
          <div>
            <div className="add__avatar">MT</div>
            <h2 className="add__name">Morgan Tate</h2>
            <p className="add__role">Product Designer @ Northwind Labs</p>
            <div className="add__links">
              <button className="passport" type="button">
                View passport
              </button>
              <img src={shareIcon} alt="" width={21} height={21} />
            </div>
          </div>
          <button className="add__close" type="button" aria-label="Close" onClick={onClose}>
            <img src={closeIcon} alt="" width={21} height={21} />
          </button>
        </div>
        <label className="add__label" htmlFor="add-note">
          Add a message
        </label>
        <textarea
          id="add-note"
          className="add__note"
          placeholder="Type here"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button className="modal__cta" type="button" onClick={() => onSend(note.trim())}>
          Send request
        </button>
      </section>
    </div>
  )
}

export function RequestSentModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="dim">
      <section className="modal modal--sent" role="dialog" aria-label="Request sent">
        <header className="modal__head">
          <h2 className="modal__title">Your request has been sent!</h2>
          <button className="modal__close" type="button" aria-label="Close" onClick={onClose}>
            <img src={closeIcon} alt="" width={17.5} height={17.5} />
          </button>
        </header>
        <p className="modal__body modal__body--tight">
          You&rsquo;ll be connected once Morgan accepts. Until then you can&rsquo;t message them. We&rsquo;ll notify you
          when they respond.
        </p>
      </section>
    </div>
  )
}
