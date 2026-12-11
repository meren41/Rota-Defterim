import { AlertTriangle, Clock, Pencil, StickyNote, Trash2, Wallet } from 'lucide-react'
import PlaceImage from './PlaceImage.jsx'
import { resizeImage } from '../data/images.js'
import { endTime } from '../utils/time.js'
import { formatDuration, formatMoney } from '../utils/format.js'

export default function StopItem({ stop, overlaps, onEdit, onDelete }) {
  return (
    <li className="relative sm:pl-24">
      {/* Saat sütunu ve zaman çizelgesi noktası */}
      <div className="absolute top-4 left-0 hidden w-16 text-right sm:block">
        <p className="text-sm font-bold text-slate-900 tabular-nums">{stop.time}</p>
        <p className="text-xs text-slate-400 tabular-nums">{endTime(stop)}</p>
      </div>
      <span className="absolute top-5 left-[82px] hidden h-3.5 w-3.5 rounded-full border-[3px] border-brand-600 bg-white ring-4 ring-slate-50 sm:block" />

      <div className="group flex gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200/80 transition hover:shadow-md sm:p-4">
        <PlaceImage
          src={resizeImage(stop.image, 330)}
          alt={stop.place}
          className="h-16 w-16 shrink-0 rounded-xl sm:h-24 sm:w-28"
          iconClass="h-6 w-6"
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-brand-700 tabular-nums sm:hidden">
                {stop.time} – {endTime(stop)}
              </p>
              <h4 className="font-bold break-words">{stop.place}</h4>
              {(stop.city || stop.category) && (
                <p className="text-xs font-medium text-slate-400">{[stop.city, stop.category].filter(Boolean).join(' · ')}</p>
              )}
            </div>
            <div className="-mt-1 -mr-1 flex shrink-0 opacity-100 transition sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
              <button
                onClick={() => onEdit(stop)}
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-brand-50 hover:text-brand-700"
                aria-label={`${stop.place} durağını düzenle`}
                title="Düzenle"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(stop)}
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                aria-label={`${stop.place} durağını sil`}
                title="Sil"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {stop.note && (
            <p className="mt-2 flex gap-1.5 rounded-lg bg-amber-50/70 px-2.5 py-1.5 text-sm text-slate-600">
              <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="break-words">{stop.note}</span>
            </p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-slate-600">
              <Clock className="h-3.5 w-3.5" /> {formatDuration(stop.duration)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-slate-600">
              <Wallet className="h-3.5 w-3.5" /> {formatMoney(stop.cost)}
            </span>
            {overlaps && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5" /> Önceki durakla çakışıyor
              </span>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}
