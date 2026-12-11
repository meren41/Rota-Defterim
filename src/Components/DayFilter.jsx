import { formatShortDate } from '../utils/format.js'

export default function DayFilter({ days, selected, onSelect }) {
  return (
    <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" aria-label="Gün filtresi">
      <button className={selected === 'all' ? 'chip-active' : 'chip-idle'} onClick={() => onSelect('all')}>
        Tüm günler
      </button>
      {days.map((day, i) => (
        <button
          key={day.date}
          className={selected === day.date ? 'chip-active' : 'chip-idle'}
          onClick={() => onSelect(day.date)}
        >
          <span className="font-bold">{i + 1}. gün</span>
          <span className="opacity-60">{formatShortDate(day.date)}</span>
        </button>
      ))}
    </nav>
  )
}
