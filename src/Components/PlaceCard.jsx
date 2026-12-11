import { Check, Clock, Plus, Wallet } from 'lucide-react'
import PlaceImage from './PlaceImage.jsx'
import { imageFor } from '../data/images.js'
import { formatDuration, formatMoney } from '../utils/format.js'

export default function PlaceCard({ place, plannedCount, onAdd }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative">
        <PlaceImage
          src={imageFor(place.wiki)}
          alt={place.name}
          className="aspect-[4/3] w-full"
          imgClassName="group-hover:scale-105"
          iconClass="h-8 w-8"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
          {place.category}
        </span>
        {plannedCount > 0 && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
            Planında{plannedCount > 1 ? ` ×${plannedCount}` : ''}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug font-bold">{place.name}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-500">{place.description}</p>

        <div className="mt-4 flex items-center gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-brand-600" /> {formatDuration(place.duration)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="h-4 w-4 text-brand-600" />
            {place.cost > 0 ? `~${formatMoney(place.cost)}` : 'Ücretsiz'}
          </span>
        </div>

        <button onClick={onAdd} className={`mt-4 w-full ${plannedCount > 0 ? 'btn-ghost' : 'btn-primary'}`}>
          <Plus className="h-4 w-4" />
          {plannedCount > 0 ? 'Bir kez daha ekle' : 'Plana ekle'}
        </button>
      </div>
    </article>
  )
}
