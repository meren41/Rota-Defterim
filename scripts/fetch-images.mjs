// Katalogdaki her şehir ve mekan için Wikipedia'dan (Wikimedia Commons) fotoğraf adresi bulur
// ve src/data/images.json dosyasına yazar. Katalog değişince çalıştır:
//   node scripts/fetch-images.mjs
import { writeFile } from 'node:fs/promises'
import { cities } from '../src/data/catalog.js'

const titles = cities.flatMap((c) => [c.wiki, ...c.places.map((p) => p.wiki)])
const images = {}

for (let i = 0; i < titles.length; i += 40) {
  const batch = titles.slice(i, i + 40)
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1' +
    '&prop=pageimages&piprop=thumbnail&pithumbsize=960&titles=' +
    encodeURIComponent(batch.join('|'))
  const { query } = await (await fetch(url, { headers: { 'User-Agent': 'rota-defterim/1.0' } })).json()

  // İstenen başlık -> Wikipedia'nın döndürdüğü başlık (normalleştirme ve yönlendirmeler)
  const resolve = new Map()
  for (const r of [...(query.normalized ?? []), ...(query.redirects ?? [])]) resolve.set(r.from, r.to)
  const byTitle = new Map(Object.values(query.pages).map((p) => [p.title, p]))

  for (const title of batch) {
    let t = title
    while (resolve.has(t)) t = resolve.get(t)
    const src = byTitle.get(t)?.thumbnail?.source
    if (src) images[title] = src.split('?')[0]
    else console.warn('Fotoğraf bulunamadı:', title)
  }
}

await writeFile(new URL('../src/data/images.json', import.meta.url), JSON.stringify(images, null, 2) + '\n')
console.log(`${Object.keys(images).length}/${titles.length} fotoğraf yazıldı.`)
