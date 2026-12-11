import { Route } from 'lucide-react'

export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-sm shadow-brand-900/30">
        <Route className="h-5 w-5" strokeWidth={2.25} />
      </span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        Rota<span className="text-accent-500">Defterim</span>
      </span>
    </span>
  )
}
