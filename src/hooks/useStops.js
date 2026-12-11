import { useEffect, useMemo, useState } from 'react'
import { createStop, normalize } from '../Interfaces/Stop.js'
import { fromMinutes, roundUpQuarter, toMinutes } from '../utils/time.js'

const STORAGE_KEY = 'rota-defterim:stops'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    // Eski sürümde kaydedilen duraklara yeni alanların varsayılanlarını ekle
    return Array.isArray(parsed) ? parsed.map((s) => ({ ...s, ...normalize(s) })) : []
  } catch {
    return []
  }
}

const byDateTime = (a, b) =>
  a.date.localeCompare(b.date) || a.time.localeCompare(b.time) || a.createdAt - b.createdAt

/**
 * Durakları LocalStorage'da saklayan ve CRUD işlemlerini sağlayan hook.
 */
export default function useStops() {
  const [stops, setStops] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stops))
  }, [stops])

  // EKLE
  const addStop = (data) => {
    const stop = createStop(data)
    setStops((prev) => [...prev, stop])
    return stop
  }

  // GÜNCELLE
  const updateStop = (id, data) =>
    setStops((prev) => prev.map((s) => (s.id === id ? { ...s, ...normalize(data) } : s)))

  // SİL
  const deleteStop = (id) => setStops((prev) => prev.filter((s) => s.id !== id))

  // LİSTELE: günlere göre gruplanmış, saate göre sıralı
  const days = useMemo(() => {
    const groups = new Map()
    for (const stop of [...stops].sort(byDateTime)) {
      if (!groups.has(stop.date)) groups.set(stop.date, [])
      groups.get(stop.date).push(stop)
    }
    return [...groups.entries()].map(([date, items]) => ({
      date,
      stops: items,
      total: items.reduce((sum, s) => sum + s.cost, 0),
      duration: items.reduce((sum, s) => sum + s.duration, 0),
      cities: [...new Set(items.map((s) => s.city).filter(Boolean))],
    }))
  }, [stops])

  const totals = useMemo(
    () => ({
      cost: stops.reduce((sum, s) => sum + s.cost, 0),
      duration: stops.reduce((sum, s) => sum + s.duration, 0),
    }),
    [stops],
  )

  /** Katalogdaki bir yerin planda kaç kez geçtiği */
  const countByPlace = useMemo(() => {
    const map = {}
    for (const s of stops) if (s.placeId) map[s.placeId] = (map[s.placeId] || 0) + 1
    return map
  }, [stops])

  /** O günün son durağı bittikten sonraki ilk çeyrek saat (gün boşsa 09:00) */
  const suggestTime = (date, ignoreId) => {
    const sameDay = stops.filter((s) => s.date === date && s.id !== ignoreId)
    if (sameDay.length === 0) return '09:00'
    const lastEnd = Math.max(...sameDay.map((s) => toMinutes(s.time) + s.duration))
    return fromMinutes(Math.min(roundUpQuarter(lastEnd), 23 * 60 + 45))
  }

  return { stops, days, totals, countByPlace, addStop, updateStop, deleteStop, suggestTime }
}
