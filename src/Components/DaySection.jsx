import { Plus } from 'lucide-react'
import StopItem from './StopItem.jsx'
import { toMinutes } from '../utils/time.js'
import { formatDuration, formatLongDate, formatTotal, formatWeekday } from '../utils/format.js'

export default function DaySection({ day, index, onEdit, onDelete, onAdd }) {
  return (
    <section className="rounded-3xl bg-slate-100/60 p-4 ring-1 ring-slate-200/60 sm:p-6">
      <header className="mb-5 flex flex-wrap items-center gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-900/20">
          <div className="text-center leading-none">
            <p className="text-[10px] font-semibold tracking-wider uppercase opacity-70">Gün</p>
            <p className="text-xl font-extrabold">{index + 1}</p>
          </div>
        </div>
        <div className="mr-auto min-w-0">
          <h3 className="text-xl font-bold">{formatLongDate(day.date)}</h3>
          <p className="text-sm text-slate-500 capitalize">
            {formatWeekday(day.date)}
            {day.cities.length > 0 && <> · {day.cities.join(', ')}</>}
          </p>
        </div>
        <div className="flex gap-2 text-sm">
          <span className="rounded-xl bg-white px-3 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-200">
            {day.stops.length} durak · {formatDuration(day.duration)}
          </span>
          <span className="rounded-xl bg-white px-3 py-1.5 font-bold text-slate-900 ring-1 ring-slate-200">
            {formatTotal(day.total)}
          </span>
        </div>
      </header>

      <ol className="relative space-y-3 sm:before:absolute sm:before:top-6 sm:before:bottom-6 sm:before:left-[88px] sm:before:w-0.5 sm:before:bg-brand-200">
        {day.stops.map((stop, i) => {
          const prev = day.stops[i - 1]
          const overlaps = prev && toMinutes(prev.time) + prev.duration > toMinutes(stop.time)
          return <StopItem key={stop.id} stop={stop} overlaps={overlaps} onEdit={onEdit} onDelete={onDelete} />
        })}
      </ol>

      <button
        onClick={() => onAdd(day.date)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 py-3 text-sm font-semibold text-slate-500 transition hover:border-brand-400 hover:bg-white hover:text-brand-700"
      >
        <Plus className="h-4 w-4" /> Bu güne durak ekle
      </button>
    </section>
  )
}
