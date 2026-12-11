/**
 * Katalogdaki bir gezilecek yer.
 *
 * @typedef {Object} Place
 * @property {string} id          Şehir içinde benzersiz kimlik
 * @property {string} name        Türkçe adı
 * @property {string} wiki        Fotoğraf için Wikipedia başlığı
 * @property {string} category    Müze, Saray, Tarihi, Park ...
 * @property {number} duration    Önerilen ziyaret süresi (dakika)
 * @property {number} cost        Yaklaşık giriş ücreti (₺)
 * @property {string} description Kısa açıklama
 */

/**
 * Katalogdaki bir şehir.
 *
 * @typedef {Object} City
 * @property {string}  id
 * @property {string}  name
 * @property {string}  locative Bulunma hâli, örn. "Paris'te"
 * @property {string}  country
 * @property {string}  wiki     Kapak fotoğrafı için Wikipedia başlığı
 * @property {string}  tagline
 * @property {Place[]} places
 */

export {}
