import { useState } from 'react'
import { CalendarDays, Clock, Hourglass, MapPin, StickyNote, Wallet, X } from 'lucide-react'
import Modal from './Modal.jsx'
import PlaceImage from './PlaceImage.jsx'
import { usePlanner } from '../context/plannerContext.js'
import { emptyStop, validateStop } from '../Interfaces/Stop.js'
import { DURATION_OPTIONS, fromMinutes, toMinutes } from '../utils/time.js'
import { formatDuration, formatShortDate, todayIso } from '../utils/format.js'

function Field({ label, icon: Icon, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  )
}

function StopEditor({ mode, initial }) {
  const { closeEditor, saveEditor, suggestTime, lastDate, days } = usePlanner()
  const isEdit = mode === 'edit'
  const fromCatalog = Boolean(initial.placeId)

  const [values, setValues] = useState(() => {
    if (isEdit) return { ...initial }
    const date = initial.date || lastDate || days.at(-1)?.date || todayIso()
    return { ...emptyStop, ...initial, date, time: suggestTime(date) }
  })
  const [errors, setErrors] = useState({})
  const [timeTouched, setTimeTouched] = useState(isEdit)

  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }))

  const changeDate = (date) => {
    // Kullanıcı saati elle değiştirmediyse, o günün ilk boş saatini öner
    setValues((v) => ({ ...v, date, time: timeTouched || !date ? v.time : suggestTime(date, initial.id) }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateStop(values)
    setErrors(found)
    if (Object.keys(found).length === 0) saveEditor(values)
  }

  const durationOptions = DURATION_OPTIONS.includes(Number(values.duration))
    ? DURATION_OPTIONS
    : [...DURATION_OPTIONS, Number(values.duration)].sort((a, b) => a - b)

  const end = values.time ? fromMinutes(toMinutes(values.time) + Number(values.duration || 0)) : ''
  const title = isEdit ? 'Durağı düzenle' : fromCatalog ? 'Planına ekle' : 'Özel durak ekle'

  return (
    <form onSubmit={submit} noValidate>
      {/* Başlık: katalogdan geliyorsa fotoğraflı */}
      {values.image ? (
        <div className="relative h-44 sm:h-52">
          <PlaceImage src={values.image} alt={values.place} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
          <div className="absolute right-5 bottom-4 left-5 text-white">
            <p className="text-xs font-semibold tracking-widest text-white/70 uppercase">{title}</p>
            <h2 id="stop-modal-title" className="text-2xl font-bold text-white">
              {values.place}
            </h2>
            <p className="text-sm text-white/80">{[values.city, values.category].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
      ) : (
        <div className="border-b border-slate-100 px-6 pt-6 pb-4">
          <h2 id="stop-modal-title" className="text-xl font-bold">
            {title}
          </h2>
          <p className="text-sm text-slate-500">Katalogda olmayan bir yer, restoran ya da ulaşım ekleyebilirsin.</p>
        </div>
      )}

      <button
        type="button"
        onClick={closeEditor}
        aria-label="Kapat"
        className={`absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full transition ${
          values.image ? 'bg-black/30 text-white hover:bg-black/50' : 'text-slate-400 hover:bg-slate-100'
        }`}
      >
        <X className="h-5 w-5" />
      </button>

      <div className="grid gap-4 p-6 sm:grid-cols-2">
        {!fromCatalog && (
          <>
            <Field label="Yer" icon={MapPin} error={errors.place} className="sm:col-span-2">
              <input
                className="input"
                placeholder="Örn. Le Marais'de akşam yemeği"
                value={values.place}
                onChange={(e) => set('place', e.target.value)}
                maxLength={80}
                autoFocus
              />
            </Field>
            <Field label="Şehir (isteğe bağlı)" className="sm:col-span-2">
              <input
                className="input"
                placeholder="Örn. Paris"
                value={values.city}
                onChange={(e) => set('city', e.target.value)}
                maxLength={40}
              />
            </Field>
          </>
        )}

        <Field label="Gün" icon={CalendarDays} error={errors.date} className="sm:col-span-2">
          <input type="date" className="input" value={values.date} onChange={(e) => changeDate(e.target.value)} />
          {days.length > 0 && (
            <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto">
              {days.map((d, i) => (
                <button
                  type="button"
                  key={d.date}
                  onClick={() => changeDate(d.date)}
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    values.date === d.date ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {i + 1}. gün · {formatShortDate(d.date)}
                </button>
              ))}
            </div>
          )}
        </Field>

        <Field label="Başlangıç" icon={Clock} error={errors.time}>
          <input
            type="time"
            className="input"
            value={values.time}
            onChange={(e) => {
              setTimeTouched(true)
              set('time', e.target.value)
            }}
          />
        </Field>

        <Field label="Süre" icon={Hourglass} error={errors.duration}>
          <select className="input" value={values.duration} onChange={(e) => set('duration', Number(e.target.value))}>
            {durationOptions.map((m) => (
              <option key={m} value={m}>
                {formatDuration(m)}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Tahmini harcama" icon={Wallet} error={errors.cost}>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-slate-400">₺</span>
            <input
              type="number"
              min="0"
              step="50"
              className="input pl-8"
              value={values.cost}
              onChange={(e) => set('cost', e.target.value)}
            />
          </div>
        </Field>

        <div className="flex items-end">
          <p className="w-full rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm text-brand-800">
            {values.time ? (
              <>
                <span className="font-semibold">{values.time}</span> – <span className="font-semibold">{end}</span> arası
              </>
            ) : (
              'Saat seç'
            )}
          </p>
        </div>

        <Field label="Not" icon={StickyNote} className="sm:col-span-2">
          <textarea
            rows={3}
            className="input resize-none"
            placeholder="Örn. Bileti önceden al, öğle yemeğini yakındaki kafede ye…"
            value={values.note}
            onChange={(e) => set('note', e.target.value)}
            maxLength={300}
          />
        </Field>
      </div>

      <div className="sticky bottom-0 flex justify-end gap-2 border-t border-slate-100 bg-white/95 px-6 py-4 backdrop-blur">
        <button type="button" onClick={closeEditor} className="btn-ghost">
          Vazgeç
        </button>
        <button type="submit" className="btn-primary">
          {isEdit ? 'Değişiklikleri kaydet' : 'Plana ekle'}
        </button>
      </div>
    </form>
  )
}

export default function StopModal() {
  const { editor, closeEditor } = usePlanner()
  return (
    <Modal open={Boolean(editor)} onClose={closeEditor} labelledBy="stop-modal-title">
      {editor && <StopEditor key={editor.initial.id || editor.initial.placeId || 'new'} {...editor} />}
    </Modal>
  )
}
