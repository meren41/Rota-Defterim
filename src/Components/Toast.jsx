import { CheckCircle2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePlanner } from '../context/plannerContext.js'

export default function Toast() {
  const { toast, dismissToast } = usePlanner()
  if (!toast) return null

  return (
    <div
      key={toast.id}
      role="status"
      className="animate-slide-up fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-2xl"
    >
      <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-300" />
      <span className="flex-1">{toast.message}</span>
      {toast.action && (
        <Link to={toast.action.to} onClick={dismissToast} className="font-semibold text-accent-400 hover:text-accent-100">
          {toast.action.label}
        </Link>
      )}
      <button onClick={dismissToast} aria-label="Kapat" className="text-white/50 hover:text-white">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
