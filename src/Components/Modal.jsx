import { useEffect } from 'react'
import { createPortal } from 'react-dom'

/** Ekranın ortasında açılan, Esc ve arka plana tıklamayla kapanan pencere */
export default function Modal({ open, onClose, children, labelledBy, size = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="animate-fade-in absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`animate-pop-in relative max-h-[92vh] w-full ${size} overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl`}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
