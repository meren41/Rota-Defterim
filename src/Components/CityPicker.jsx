import PlaceImage from './PlaceImage.jsx'
import { imageFor } from '../data/images.js'

export default function CityPicker({ cities, selected, onSelect }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6" role="tablist" aria-label="Şehir seç">
      {cities.map((city) => {
        const active = city.id === selected
        return (
          <button
            key={city.id}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(city.id)}
            className={`group flex shrink-0 items-center gap-3 rounded-2xl p-2 pr-5 text-left transition ${
              active
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                : 'bg-white ring-1 ring-slate-200 hover:ring-slate-300 hover:shadow-md'
            }`}
          >
            <PlaceImage
              src={imageFor(city.wiki, 330)}
              alt=""
              className="h-12 w-12 shrink-0 rounded-xl"
              imgClassName="group-hover:scale-110"
              iconClass="h-4 w-4"
            />
            <span>
              <span className={`block text-sm font-bold ${active ? 'text-white' : 'text-slate-900'}`}>{city.name}</span>
              <span className={`block text-xs ${active ? 'text-white/60' : 'text-slate-400'}`}>{city.country}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
