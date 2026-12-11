import { CalendarDays, Hourglass, MapPin, Wallet } from 'lucide-react'
import { formatDuration, formatTotal } from '../utils/format.js'

function Stat({ icon: Icon, label, value, tone }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-400">{label}</p>
        <p className="truncate text-lg font-bold text-slate-900">{value}</p>
      </div>
    </div>
  )
}

export default function PlanSummary({ dayCount, stopCount, duration, cost }) {
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Plan özeti">
      <Stat icon={CalendarDays} label="Gün" value={dayCount} tone="bg-brand-50 text-brand-700" />
      <Stat icon={MapPin} label="Durak" value={stopCount} tone="bg-sky-50 text-sky-600" />
      <Stat icon={Hourglass} label="Toplam süre" value={formatDuration(duration)} tone="bg-violet-50 text-violet-600" />
      <Stat icon={Wallet} label="Tahmini bütçe" value={formatTotal(cost)} tone="bg-accent-50 text-accent-600" />
    </section>
  )
}
