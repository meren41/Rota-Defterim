import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX } from 'lucide-react'
import CityPicker from '../Components/CityPicker.jsx'
import CityHero from '../Components/CityHero.jsx'
import PlaceCard from '../Components/PlaceCard.jsx'
import { cities, findCity } from '../data/catalog.js'
import { imageFor } from '../data/images.js'
import { usePlanner } from '../context/plannerContext.js'

const ALL = 'Tümü'

export default function DiscoverPage() {
  const [params, setParams] = useSearchParams()
  const city = findCity(params.get('sehir')) || cities[0]
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')
  const { countByPlace, openAdd } = usePlanner()

  const selectCity = (id) => {
    setParams({ sehir: id })
    setCategory(ALL)
    setQuery('')
  }

  const categories = useMemo(() => [ALL, ...new Set(city.places.map((p) => p.category))], [city])

  const visible = city.places.filter((p) => {
    const q = query.trim().toLocaleLowerCase('tr')
    return (
      (category === ALL || p.category === category) &&
      (!q || `${p.name} ${p.description}`.toLocaleLowerCase('tr').includes(q))
    )
  })

  const key = (place) => `${city.id}/${place.id}`
  const plannedInCity = city.places.filter((p) => countByPlace[key(p)]).length

  const addToPlan = (place) =>
    openAdd({
      place: place.name,
      city: city.name,
      category: place.category,
      image: imageFor(place.wiki),
      placeId: key(place),
      duration: place.duration,
      cost: place.cost,
    })

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <section className="space-y-4">
        <div>
          <h2 className="text-sm font-bold tracking-wide text-slate-400 uppercase">Nereye gidiyorsun?</h2>
        </div>
        <CityPicker cities={cities} selected={city.id} onSelect={selectCity} />
      </section>

      <CityHero city={city} plannedCount={plannedInCity} />

      <section className="space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{city.locative} gezilecek yerler</h2>
            <p className="mt-1 text-sm text-slate-500">Bir yer seç, gününü ve saatini belirleyip planına ekle.</p>
          </div>
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              className="input pl-10"
              placeholder="Mekan ara…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={category === c ? 'chip-active' : 'chip-idle'}>
              {c}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                plannedCount={countByPlace[key(place)] || 0}
                onAdd={() => addToPlan(place)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-slate-200 py-16 text-center">
            <SearchX className="h-10 w-10 text-slate-300" />
            <p className="mt-3 font-semibold text-slate-700">Aramana uygun yer bulunamadı</p>
            <p className="text-sm text-slate-500">Farklı bir kelime ya da kategori dene.</p>
          </div>
        )}
      </section>
    </div>
  )
}
