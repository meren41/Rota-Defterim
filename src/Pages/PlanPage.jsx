import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import PlanSummary from '../Components/PlanSummary.jsx'
import DayFilter from '../Components/DayFilter.jsx'
import DaySection from '../Components/DaySection.jsx'
import EmptyState from '../Components/EmptyState.jsx'
import { usePlanner } from '../context/plannerContext.js'
import { formatShortDate } from '../utils/format.js'

export default function PlanPage() {
  const { stops, days, totals, openAdd, openEdit, askDelete } = usePlanner()
  const [selectedDay, setSelectedDay] = useState('all')

  // Seçili gün silinmişse "tüm günler"e dön
  const activeDay = days.some((d) => d.date === selectedDay) ? selectedDay : 'all'
  const visibleDays = days
    .map((day, index) => ({ day, index }))
    .filter(({ day }) => activeDay === 'all' || day.date === activeDay)

  const range =
    days.length > 1
      ? `${formatShortDate(days[0].date)} – ${formatShortDate(days.at(-1).date)}`
      : days[0] && formatShortDate(days[0].date)

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-wide text-accent-500 uppercase">Gezi planı</p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Planım</h1>
          {range && <p className="mt-1 text-slate-500">{range}</p>}
        </div>
        {days.length > 0 && (
          <Link to="/" className="btn-ghost">
            <Compass className="h-4 w-4" /> Yer ekle
          </Link>
        )}
      </div>

      {days.length === 0 ? (
        <EmptyState onAddCustom={() => openAdd()} />
      ) : (
        <>
          <PlanSummary
            dayCount={days.length}
            stopCount={stops.length}
            duration={totals.duration}
            cost={totals.cost}
          />
          <DayFilter days={days} selected={activeDay} onSelect={setSelectedDay} />
          <div className="space-y-6">
            {visibleDays.map(({ day, index }) => (
              <DaySection
                key={day.date}
                day={day}
                index={index}
                onEdit={openEdit}
                onDelete={askDelete}
                onAdd={(date) => openAdd({ date })}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
