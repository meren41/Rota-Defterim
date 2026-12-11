# 🗺️ Rota Defterim

Şehir seç, fotoğraflı katalogdan gezilecek yerleri keşfet ve planına ekle. Her durağın **günü, saati, süresi, tahmini harcaması ve notu** olur; planını **gün gün**, zaman çizelgesi şeklinde görürsün.

> Canlı demo: (https://rota-defterim.netlify.app/)

![Keşfet sayfası](docs/kesfet.jpg)

| Mekan kataloğu | Plana ekleme penceresi |
| --- | --- |
| ![Mekan kartları](docs/kesfet-mekanlar.jpg) | ![Plana ekle](docs/plana-ekle.jpg) |

![Planım sayfası](docs/planim.jpg)

<p>
  <img src="docs/mobil-kesfet.jpg" alt="Mobil Keşfet" width="240" />
  <img src="docs/mobil-planim.jpg" alt="Mobil Planım" width="240" />
</p>

## Özellikler

**Keşfet sayfası**
- 7 şehir: Paris, İstanbul, Roma, Londra, Barselona, Amsterdam, Kapadokya. Toplam 59 gezilecek yer var.
- Her şehrin kapak fotoğrafı ve her mekanın fotoğrafı, kategorisi, kısa açıklaması, önerilen süresi ve yaklaşık ücreti gösterilir.
- Kategoriye göre filtreleme ve mekan arama.
- Planda olan mekanlar "Planında" rozetiyle işaretlenir.

**Planım sayfası**
- Duraklar güne göre gruplanır, saat sırasıyla zaman çizelgesinde listelenir. Başlangıç ve bitiş saati gösterilir.
- Gün, durak, toplam süre ve tahmini bütçe özeti; her gün için ayrıca toplam süre ve harcama.
- Saatleri çakışan duraklar için uyarı.
- Gün filtresi ve "Bu güne durak ekle" kısayolu.

**CRUD işlemleri**

| İşlem | Nerede |
| --- | --- |
| **Ekle** | Katalogdan "Plana ekle" ya da menüdeki "Özel durak" düğmesi. Açılan pencerede gün, saat, süre, harcama ve not girilir. Saat, o günün ilk boş saatine göre otomatik önerilir. |
| **Listele** | Planım sayfası: gün gün, saat sırasıyla. |
| **Güncelle** | Duraktaki ✏️ düğmesi. Aynı pencere dolu olarak açılır. |
| **Sil** | Duraktaki 🗑️ düğmesi. Önce onay penceresi açılır. |

Veriler tarayıcının **LocalStorage**'ında saklanır; sayfa yenilense de plan kaybolmaz.

## Kullanılan teknolojiler

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/): Keşfet (`/`) ve Planım (`/plan`) sayfaları
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) ikonları
- LocalStorage
- Netlify (yayın)

## Klasör yapısı

```
src/
├── Components/          # Arayüz parçaları
│   ├── Layout.jsx           # Menü + sayfa + alt bilgi + pencereler
│   ├── Navbar.jsx, Footer.jsx, Logo.jsx
│   ├── CityPicker.jsx       # Şehir seçici
│   ├── CityHero.jsx         # Şehir kapak fotoğrafı
│   ├── PlaceCard.jsx        # Katalogdaki mekan kartı
│   ├── PlaceImage.jsx       # Yüklenirken iskelet gösteren fotoğraf
│   ├── StopModal.jsx        # Ekle / Güncelle penceresi
│   ├── ConfirmDialog.jsx    # Silme onayı
│   ├── Modal.jsx, Toast.jsx
│   ├── PlanSummary.jsx      # Plan özeti kartları
│   ├── DayFilter.jsx        # Gün filtresi
│   ├── DaySection.jsx       # Bir günün zaman çizelgesi
│   ├── StopItem.jsx         # Tek durak
│   └── EmptyState.jsx       # Plan boşken
├── Pages/
│   ├── DiscoverPage.jsx     # Keşfet
│   └── PlanPage.jsx         # Planım
├── Interfaces/
│   ├── Stop.js              # Durak veri modeli + doğrulama
│   └── Place.js             # Şehir / mekan veri modeli
├── context/                 # Uygulama geneli durum (PlannerProvider)
├── hooks/useStops.js        # LocalStorage + CRUD
├── data/
│   ├── catalog.js           # Şehirler ve mekanlar
│   ├── images.json          # Fotoğraf adresleri (script ile üretilir)
│   └── images.js
└── utils/                   # Tarih, para ve saat yardımcıları
scripts/
└── fetch-images.mjs         # Katalog için Wikipedia'dan fotoğraf adreslerini toplar
```

## Kurulum ve çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu: http://localhost:5173
npm run build    # üretim derlemesi (dist/ klasörü)
npm run preview  # derlemeyi yerelde önizleme
```

Kataloğa yeni şehir ya da mekan eklersen fotoğraf adreslerini yenile:

```bash
node scripts/fetch-images.mjs
```

## Netlify ile yayına alma

Projede `netlify.toml` hazır olduğu için ek ayar gerekmez. Sayfa yönlendirmeleri (`/plan`) de bu dosyada tanımlı.

1. Projeyi GitHub'a yükle.
2. [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → GitHub deposunu seç.
3. Build command `npm run build`, publish directory `dist` olarak otomatik gelir → **Deploy**.
4. Çıkan linki bu README'deki "Canlı demo" satırına ekle.

## Kaynaklar

- Fotoğraflar [Wikimedia Commons](https://commons.wikimedia.org) üzerinden, Wikipedia makalelerinin ana görsellerinden alınmıştır; her biri kendi özgür lisansına tabidir.
- Ücretler yaklaşık tahminlerdir; plana eklerken değiştirilebilir.
