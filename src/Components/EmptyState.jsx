import { Link } from 'react-router-dom'
import { Compass, Map, Plus } from 'lucide-react'

export default function EmptyState({ onAddCustom }) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-200/80">
      <div className="relative mb-6">
        <div className="grid h-20 w-20 place-items-center rounded-3xl bg-brand-50 text-brand-600">
          <Map className="h-10 w-10" />
        </div>
        <span className="absolute -right-2 -bottom-2 grid h-9 w-9 place-items-center rounded-full bg-accent-500 text-white ring-4 ring-white">
          <Plus className="h-5 w-5" strokeWidth={3} />
        </span>
      </div>
      <h2 className="text-2xl font-bold">Planın henüz boş</h2>
      <p className="mt-2 max-w-md text-slate-500">
        Keşfet sayfasından bir şehir seç ve beğendiğin yerleri planına ekle. Duraklar burada gün gün, saat sırasıyla
        listelenir.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link to="/" className="btn-primary">
          <Compass className="h-4 w-4" /> Şehirleri keşfet
        </Link>
        <button onClick={onAddCustom} className="btn-ghost">
          <Plus className="h-4 w-4" /> Özel durak ekle
        </button>
      </div>
    </div>
  )
}
