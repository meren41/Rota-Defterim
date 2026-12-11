import images from './images.json'

/** Wikimedia küçük resim adresini başka bir standart genişliğe (330, 500, 960, 1280 ...) çevirir */
export const resizeImage = (url, size) => (url ? url.replace(/\/\d+px-/, `/${size}px-`) : '')

/** Wikipedia başlığına karşılık gelen fotoğraf adresi (yoksa boş) */
export const imageFor = (wikiTitle, size = 960) => resizeImage(images[wikiTitle] || '', size)
