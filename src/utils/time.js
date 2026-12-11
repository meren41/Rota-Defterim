/** "09:30" -> 570 */
export const toMinutes = (time) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

/** 570 -> "09:30" (gece yarısını geçerse 24 saate göre sarar) */
export const fromMinutes = (total) => {
  const t = ((total % 1440) + 1440) % 1440
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

/** Durağın bitiş saati */
export const endTime = (stop) => fromMinutes(toMinutes(stop.time) + stop.duration)

/** Dakikayı bir sonraki çeyrek saate yuvarlar */
export const roundUpQuarter = (minutes) => Math.ceil(minutes / 15) * 15

export const DURATION_OPTIONS = [15, 30, 45, 60, 75, 90, 120, 150, 180, 240, 300, 360, 480]
