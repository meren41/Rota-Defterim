/**
 * Plandaki bir durak.
 *
 * @typedef {Object} Stop
 * @property {string} id        Benzersiz kimlik
 * @property {string} date      Gün (YYYY-AA-GG)
 * @property {string} time      Başlangıç saati (SS:DD)
 * @property {number} duration  Süre (dakika)
 * @property {string} place     Yer adı
 * @property {string} city      Şehir adı (isteğe bağlı)
 * @property {string} category  Kategori (katalogdan gelir, isteğe bağlı)
 * @property {string} image     Fotoğraf adresi (katalogdan gelir, isteğe bağlı)
 * @property {string} placeId   Katalogdaki yerin kimliği: "sehir/yer" (özel duraklarda boş)
 * @property {number} cost      Tahmini harcama (₺)
 * @property {string} note      Not
 * @property {number} createdAt Oluşturulma zamanı (ms)
 */

/** @type {Omit<Stop, 'id' | 'createdAt'>} */
export const emptyStop = {
  date: '',
  time: '09:00',
  duration: 60,
  place: '',
  city: '',
  category: '',
  image: '',
  placeId: '',
  cost: 0,
  note: '',
}

/**
 * Form verisini doğrular. Hata yoksa boş nesne döner.
 * @param {Partial<Stop>} data
 * @returns {Record<string, string>}
 */
export function validateStop(data) {
  const errors = {}
  if (!data.date) errors.date = 'Gün seçmelisin.'
  if (!data.time) errors.time = 'Saat girmelisin.'
  if (!data.place || !data.place.trim()) errors.place = 'Yer adı boş olamaz.'
  if (!(Number(data.duration) > 0)) errors.duration = 'Süre seçmelisin.'
  if (data.cost === '' || Number.isNaN(Number(data.cost)) || Number(data.cost) < 0) {
    errors.cost = 'Harcama 0 veya daha büyük olmalı.'
  }
  return errors
}

/**
 * Alanları temizler, tiplerini düzeltir; eski kayıtlarda olmayan alanlara varsayılan verir.
 * @param {Partial<Stop>} data
 * @returns {Omit<Stop, 'id' | 'createdAt'>}
 */
export function normalize(data) {
  return {
    date: data.date || '',
    time: data.time || '09:00',
    duration: Number(data.duration) > 0 ? Number(data.duration) : 60,
    place: (data.place || '').trim(),
    city: (data.city || '').trim(),
    category: data.category || '',
    image: data.image || '',
    placeId: data.placeId || '',
    cost: Number(data.cost) || 0,
    note: (data.note || '').trim(),
  }
}

/**
 * Form verisinden yeni bir Stop üretir.
 * @returns {Stop}
 */
export function createStop(data) {
  return { ...normalize(data), id: crypto.randomUUID(), createdAt: Date.now() }
}
