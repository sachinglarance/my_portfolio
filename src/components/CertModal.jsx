import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// Popup that shows a certificate image; closes on ✕, backdrop click or Esc.
export default function CertModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [cert, onClose])

  if (!cert) return null
  return createPortal(
    <div className="cert-modal" role="dialog" aria-modal="true" aria-label={`${cert.name} certificate`} onClick={onClose}>
      <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="cert-modal-head">
          <b>{cert.name}</b>
          <button className="cert-modal-close" onClick={onClose} aria-label="Close" autoFocus>✕</button>
        </div>
        <img src={cert.image} alt={`${cert.name} certificate`} />
      </div>
    </div>,
    document.body,
  )
}
