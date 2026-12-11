import { CalendarCheck, Landmark } from 'lucide-react'
import PlaceImage from './PlaceImage.jsx'
import { imageFor } from '../data/images.js'

export default function CityHero({ city, plannedCount }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-xl shadow-slate-900/10">
      <div className="absolute inset-0">
        <PlaceImage src={imageFor(city.wiki, 1280)} alt={city.name} className="h-full w-full" iconClass="h-10 w-10" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-slate-950/10" />

      <div className="relative flex min-h-[280px] flex-col justify-end gap-4 p-6 sm:min-h-[340px] sm:p-10">
        <p className="text-xs font-bold tracking-[0.2em] text-accent-400 uppercase">{city.country}</p>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">{city.name}</h1>
          <p className="mt-3 max-w-xl text-base text-white/80 sm:text-lg">{city.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium text-white backdrop-blur">
            <Landmark className="h-4 w-4" /> {city.places.length} gezilecek yer
          </span>
          {plannedCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1.5 text-sm font-semibold text-white">
              <CalendarCheck className="h-4 w-4" /> {plannedCount} tanesi planında
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
