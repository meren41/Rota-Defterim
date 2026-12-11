const currency = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 0,
})

const longDate = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
const weekday = new Intl.DateTimeFormat('tr-TR', { weekday: 'long' })
const shortDate = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short' })

/** "2026-12-10" -> yerel saat diliminde Date (UTC kaymasını önler) */
function toDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatMoney = (value) => (value > 0 ? currency.format(value) : 'Ücretsiz')
export const formatTotal = (value) => currency.format(value)
export const formatLongDate = (iso) => longDate.format(toDate(iso))
export const formatWeekday = (iso) => weekday.format(toDate(iso))
export const formatShortDate = (iso) => shortDate.format(toDate(iso))

/** 90 -> "1 sa 30 dk" */
export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m} dk`
  return m ? `${h} sa ${m} dk` : `${h} sa`
}

/** Bugünün tarihi: YYYY-AA-GG */
export const todayIso = () => new Date().toLocaleDateString('sv-SE')
