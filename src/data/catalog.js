/**
 * Şehir ve mekan kataloğu.
 * - `wiki`: fotoğrafın alındığı İngilizce Wikipedia başlığı (bkz. scripts/fetch-images.mjs)
 * - `duration`: önerilen ziyaret süresi (dakika)
 * - `cost`: kişi başı yaklaşık giriş ücreti (₺). Tahminidir, plana eklerken değiştirilebilir.
 *
 * @typedef {import('../Interfaces/Place.js').Place} Place
 * @typedef {import('../Interfaces/Place.js').City} City
 */

/** @type {City[]} */
export const cities = [
  {
    id: 'paris',
    name: 'Paris',
    locative: "Paris'te",
    country: 'Fransa',
    wiki: 'Paris',
    tagline: 'Işıklar şehri: sanat, mimari ve Sen Nehri kıyısında uzun yürüyüşler.',
    places: [
      { id: 'eyfel', name: 'Eyfel Kulesi', wiki: 'Eiffel Tower', category: 'Simge yapı', duration: 120, cost: 1800, description: 'Paris\'in sembolü; zirveden tüm şehri görebilirsin. Gün batımı saatleri çok kalabalık olur.' },
      { id: 'louvre', name: 'Louvre Müzesi', wiki: 'Louvre', category: 'Müze', duration: 180, cost: 1100, description: 'Mona Lisa ve Venüs de Milo\'ya ev sahipliği yapan dünyanın en büyük sanat müzesi.' },
      { id: 'notre-dame', name: 'Notre-Dame Katedrali', wiki: 'Notre-Dame de Paris', category: 'Dini yapı', duration: 60, cost: 0, description: 'Gotik mimarinin başyapıtı; restorasyondan sonra yeniden ziyarete açıldı.' },
      { id: 'zafer-taki', name: 'Zafer Takı', wiki: 'Arc de Triomphe', category: 'Tarihi', duration: 45, cost: 800, description: 'Şanzelize\'nin ucunda; terasından 12 caddenin yıldız gibi açıldığını görürsün.' },
      { id: 'sacre-coeur', name: 'Sacré-Cœur Bazilikası', wiki: 'Sacré-Cœur, Paris', category: 'Dini yapı', duration: 60, cost: 0, description: 'Montmartre tepesindeki beyaz bazilika; ressamlar meydanı hemen yanında.' },
      { id: 'orsay', name: 'Orsay Müzesi', wiki: "Musée d'Orsay", category: 'Müze', duration: 150, cost: 800, description: 'Eski bir tren garında izlenimci tablolar: Monet, Van Gogh, Renoir.' },
      { id: 'versay', name: 'Versay Sarayı', wiki: 'Palace of Versailles', category: 'Saray', duration: 240, cost: 1050, description: 'Aynalı Salon ve devasa bahçeler. Şehir dışında, yarım gün ayır.' },
      { id: 'sainte-chapelle', name: 'Sainte-Chapelle', wiki: 'Sainte-Chapelle', category: 'Dini yapı', duration: 45, cost: 650, description: 'Duvarları neredeyse tamamen vitraydan oluşan küçük ama büyüleyici şapel.' },
      { id: 'sanzelize', name: 'Şanzelize Caddesi', wiki: 'Champs-Élysées', category: 'Cadde', duration: 90, cost: 0, description: 'Mağazalar ve kafelerle dolu ünlü bulvar; akşam yürüyüşü için ideal.' },
    ],
  },
  {
    id: 'istanbul',
    name: 'İstanbul',
    locative: "İstanbul'da",
    country: 'Türkiye',
    wiki: 'Istanbul',
    tagline: 'İki kıtayı birleştiren şehir: saraylar, çarşılar ve Boğaz manzarası.',
    places: [
      { id: 'ayasofya', name: 'Ayasofya', wiki: 'Hagia Sophia', category: 'Dini yapı', duration: 60, cost: 0, description: '1500 yıllık kubbesiyle Bizans ve Osmanlı mirasını bir arada taşıyan yapı.' },
      { id: 'topkapi', name: 'Topkapı Sarayı', wiki: 'Topkapı Palace', category: 'Saray', duration: 180, cost: 1000, description: 'Osmanlı padişahlarının sarayı; Harem bölümü ayrıca gezilir.' },
      { id: 'sultanahmet', name: 'Sultanahmet Camii', wiki: 'Blue Mosque, Istanbul', category: 'Dini yapı', duration: 45, cost: 0, description: 'İç süslemelerindeki mavi çinileri nedeniyle "Mavi Camii" olarak da bilinir.' },
      { id: 'kapalicarsi', name: 'Kapalıçarşı', wiki: 'Grand Bazaar, Istanbul', category: 'Çarşı', duration: 120, cost: 0, description: 'Dünyanın en eski kapalı çarşılarından; 4000\'den fazla dükkân.' },
      { id: 'yerebatan', name: 'Yerebatan Sarnıcı', wiki: 'Basilica Cistern', category: 'Tarihi', duration: 45, cost: 700, description: 'Yüzlerce sütunlu Bizans sarnıcı ve ünlü Medusa başları.' },
      { id: 'galata', name: 'Galata Kulesi', wiki: 'Galata Tower', category: 'Simge yapı', duration: 60, cost: 900, description: 'Haliç ve Tarihi Yarımada\'ya 360 derece bakan Ceneviz kulesi.' },
      { id: 'dolmabahce', name: 'Dolmabahçe Sarayı', wiki: 'Dolmabahçe Palace', category: 'Saray', duration: 120, cost: 900, description: 'Boğaz kıyısındaki görkemli saray; dev kristal avizesiyle ünlü.' },
      { id: 'suleymaniye', name: 'Süleymaniye Camii', wiki: 'Süleymaniye Mosque', category: 'Dini yapı', duration: 45, cost: 0, description: 'Mimar Sinan\'ın eseri; avlusundan Haliç manzarası harika.' },
      { id: 'kiz-kulesi', name: 'Kız Kulesi', wiki: "Maiden's Tower", category: 'Simge yapı', duration: 90, cost: 500, description: 'Üsküdar açığındaki küçük adacıkta efsaneleriyle ünlü kule.' },
    ],
  },
  {
    id: 'roma',
    name: 'Roma',
    locative: "Roma'da",
    country: 'İtalya',
    wiki: 'Rome',
    tagline: 'Açık hava müzesi: antik kalıntılar, meydanlar ve İtalyan mutfağı.',
    places: [
      { id: 'kolezyum', name: 'Kolezyum', wiki: 'Colosseum', category: 'Tarihi', duration: 120, cost: 900, description: 'Antik Roma\'nın dev amfitiyatrosu. Bilet Roma Forumu\'nu da kapsar.' },
      { id: 'forum', name: 'Roma Forumu', wiki: 'Roman Forum', category: 'Tarihi', duration: 120, cost: 0, description: 'Antik şehrin kalbi; tapınak ve bazilika kalıntıları. Kolezyum biletine dahil.' },
      { id: 'pantheon', name: 'Pantheon', wiki: 'Pantheon, Rome', category: 'Tarihi', duration: 45, cost: 250, description: '2000 yıllık, ortası açık kubbesiyle mühendislik harikası.' },
      { id: 'trevi', name: 'Trevi Çeşmesi', wiki: 'Trevi Fountain', category: 'Simge yapı', duration: 30, cost: 0, description: 'Bozuk para at, Roma\'ya geri dön! Sabah erken saatlerde daha sakin.' },
      { id: 'vatikan', name: 'Vatikan Müzeleri', wiki: 'Vatican Museums', category: 'Müze', duration: 180, cost: 1000, description: 'Sistine Şapeli ve Raphael odaları. Online bilet almak şart.' },
      { id: 'st-peter', name: 'Aziz Petrus Bazilikası', wiki: "St. Peter's Basilica", category: 'Dini yapı', duration: 90, cost: 0, description: 'Michelangelo\'nun kubbesine tırmanmak ücretli ama manzara buna değer.' },
      { id: 'ispanyol', name: 'İspanyol Merdivenleri', wiki: 'Spanish Steps', category: 'Meydan', duration: 30, cost: 0, description: '135 basamaklı ünlü merdiven; çevresi lüks alışveriş sokakları.' },
      { id: 'sant-angelo', name: "Castel Sant'Angelo", wiki: "Castel Sant'Angelo", category: 'Tarihi', duration: 90, cost: 800, description: 'Hadrian\'ın mozolesinden kaleye dönüşen yapı; çatıdan Tiber manzarası.' },
      { id: 'navona', name: 'Piazza Navona', wiki: 'Piazza Navona', category: 'Meydan', duration: 45, cost: 0, description: 'Bernini\'nin Dört Nehir Çeşmesi ile Barok meydan.' },
    ],
  },
  {
    id: 'londra',
    name: 'Londra',
    locative: "Londra'da",
    country: 'Birleşik Krallık',
    wiki: 'London',
    tagline: 'Kraliyet mirası, ücretsiz dünya müzeleri ve Thames kıyısı.',
    places: [
      { id: 'big-ben', name: 'Big Ben', wiki: 'Big Ben', category: 'Simge yapı', duration: 30, cost: 0, description: 'Westminster Sarayı\'nın saat kulesi; Westminster Köprüsü\'nden fotoğraf çek.' },
      { id: 'tower', name: 'Londra Kalesi', wiki: 'Tower of London', category: 'Tarihi', duration: 180, cost: 2000, description: 'Kraliyet mücevherlerinin sergilendiği 1000 yıllık kale.' },
      { id: 'british-museum', name: 'British Museum', wiki: 'British Museum', category: 'Müze', duration: 180, cost: 0, description: 'Rosetta Taşı ve Mısır mumyaları. Giriş ücretsiz.' },
      { id: 'tower-bridge', name: 'Tower Bridge', wiki: 'Tower Bridge', category: 'Simge yapı', duration: 60, cost: 800, description: 'Cam zeminli üst geçidinden Thames\'i ayaklarının altında gör.' },
      { id: 'buckingham', name: 'Buckingham Sarayı', wiki: 'Buckingham Palace', category: 'Saray', duration: 60, cost: 0, description: 'Nöbet değişimi töreni için sabah 11\'den önce orada ol.' },
      { id: 'london-eye', name: 'London Eye', wiki: 'London Eye', category: 'Manzara', duration: 60, cost: 2400, description: '135 metrelik dönme dolap; bir tur yaklaşık 30 dakika sürer.' },
      { id: 'westminster', name: 'Westminster Manastırı', wiki: 'Westminster Abbey', category: 'Dini yapı', duration: 90, cost: 1700, description: 'Kraliyet taç giyme törenlerinin yapıldığı gotik kilise.' },
      { id: 'national-gallery', name: 'National Gallery', wiki: 'National Gallery', category: 'Müze', duration: 120, cost: 0, description: 'Trafalgar Meydanı\'nda; Van Gogh\'un Ayçiçekleri burada. Giriş ücretsiz.' },
    ],
  },
  {
    id: 'barselona',
    name: 'Barselona',
    locative: "Barselona'da",
    country: 'İspanya',
    wiki: 'Barcelona',
    tagline: 'Gaudí\'nin renkli mimarisi, Akdeniz sahili ve tapas kültürü.',
    places: [
      { id: 'sagrada', name: 'Sagrada Família', wiki: 'Sagrada Família', category: 'Dini yapı', duration: 120, cost: 1700, description: 'Gaudí\'nin 140 yıldır inşası süren başyapıtı. Bilet önceden alınmalı.' },
      { id: 'park-guell', name: 'Park Güell', wiki: 'Park Güell', category: 'Park', duration: 90, cost: 900, description: 'Mozaik kertenkelesi ve şehir manzarasıyla masalsı park.' },
      { id: 'batllo', name: 'Casa Batlló', wiki: 'Casa Batlló', category: 'Mimari', duration: 90, cost: 1800, description: 'Ejderha sırtını andıran çatısıyla Gaudí\'nin en renkli evi.' },
      { id: 'rambla', name: 'La Rambla', wiki: 'La Rambla, Barcelona', category: 'Cadde', duration: 60, cost: 0, description: 'Şehrin en canlı caddesi; yolun ortasındaki Boqueria Pazarı\'nı kaçırma.' },
      { id: 'pedrera', name: 'Casa Milà (La Pedrera)', wiki: 'La Pedrera, Barcelona', category: 'Mimari', duration: 90, cost: 1400, description: 'Dalgalı taş cephe ve heykelsi bacalarıyla ünlü çatı terası.' },
      { id: 'gotik', name: 'Gotik Mahalle', wiki: 'Gothic Quarter, Barcelona', category: 'Tarihi', duration: 120, cost: 0, description: 'Dar taş sokaklar, katedral ve gizli meydanlar.' },
      { id: 'montjuic', name: 'Montjuïc Tepesi', wiki: 'Montjuïc', category: 'Manzara', duration: 150, cost: 0, description: 'Kale, müzeler ve akşamları sihirli ışıklı çeşme gösterisi.' },
      { id: 'camp-nou', name: 'Camp Nou', wiki: 'Camp Nou', category: 'Stadyum', duration: 120, cost: 1500, description: 'FC Barcelona\'nın efsanevi stadyumu ve müzesi.' },
    ],
  },
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    locative: "Amsterdam'da",
    country: 'Hollanda',
    wiki: 'Amsterdam',
    tagline: 'Kanallar, bisikletler ve dünyaca ünlü Hollandalı ressamlar.',
    places: [
      { id: 'rijksmuseum', name: 'Rijksmuseum', wiki: 'Rijksmuseum', category: 'Müze', duration: 180, cost: 1250, description: 'Rembrandt\'ın Gece Devriyesi ve Vermeer tabloları.' },
      { id: 'van-gogh', name: 'Van Gogh Müzesi', wiki: 'Van Gogh Museum', category: 'Müze', duration: 120, cost: 1100, description: 'Dünyanın en büyük Van Gogh koleksiyonu. Saatli bilet gerekir.' },
      { id: 'anne-frank', name: 'Anne Frank Evi', wiki: 'Anne Frank House', category: 'Müze', duration: 90, cost: 850, description: 'Anne Frank\'ın saklandığı ev. Biletler haftalar önce tükenir.' },
      { id: 'dam', name: 'Dam Meydanı', wiki: 'Dam Square', category: 'Meydan', duration: 30, cost: 0, description: 'Şehrin merkezi; Kraliyet Sarayı ve Ulusal Anıt burada.' },
      { id: 'vondelpark', name: 'Vondelpark', wiki: 'Vondelpark', category: 'Park', duration: 60, cost: 0, description: 'Şehrin en büyük parkı; bisiklet turu için ideal.' },
      { id: 'kanallar', name: 'Kanal Tekne Turu', wiki: 'Canals of Amsterdam', category: 'Tur', duration: 75, cost: 1000, description: 'UNESCO listesindeki kanallarda tekneyle şehir turu.' },
      { id: 'kraliyet-sarayi', name: 'Amsterdam Kraliyet Sarayı', wiki: 'Royal Palace of Amsterdam', category: 'Saray', duration: 75, cost: 600, description: '17. yüzyıldan kalma belediye binası, bugün kraliyet sarayı.' },
      { id: 'begijnhof', name: 'Begijnhof', wiki: 'Begijnhof, Amsterdam', category: 'Tarihi', duration: 30, cost: 0, description: 'Şehrin ortasında saklı, sessiz bir avlu ve en eski ahşap ev.' },
    ],
  },
  {
    id: 'kapadokya',
    name: 'Kapadokya',
    locative: "Kapadokya'da",
    country: 'Türkiye',
    wiki: 'Cappadocia',
    tagline: 'Peri bacaları, yeraltı şehirleri ve gün doğumunda balonlar.',
    places: [
      { id: 'balon', name: 'Sıcak Hava Balonu Turu', wiki: 'Göreme', category: 'Tur', duration: 180, cost: 9000, description: 'Gün doğumunda vadilerin üzerinde uçuş. Hava koşullarına bağlıdır.' },
      { id: 'goreme-muze', name: 'Göreme Açık Hava Müzesi', wiki: 'Göreme Historical National Park', category: 'Müze', duration: 120, cost: 800, description: 'Kayalara oyulmuş, freskli Bizans kiliseleri.' },
      { id: 'uchisar', name: 'Uçhisar Kalesi', wiki: 'Uçhisar', category: 'Manzara', duration: 60, cost: 200, description: 'Bölgenin en yüksek noktası; gün batımı manzarası muhteşem.' },
      { id: 'derinkuyu', name: 'Derinkuyu Yeraltı Şehri', wiki: 'Derinkuyu underground city', category: 'Tarihi', duration: 90, cost: 600, description: '8 kat derinliğe inen, binlerce kişiyi barındırabilen yeraltı şehri.' },
      { id: 'kaymakli', name: 'Kaymaklı Yeraltı Şehri', wiki: 'Kaymakli underground city', category: 'Tarihi', duration: 75, cost: 600, description: 'Dar tünellerle birbirine bağlanan odalar ve ahırlar.' },
      { id: 'ihlara', name: 'Ihlara Vadisi', wiki: 'Ihlara valley', category: 'Doğa', duration: 180, cost: 300, description: 'Melendiz Çayı boyunca 14 km\'lik kanyon yürüyüşü.' },
      { id: 'avanos', name: 'Avanos', wiki: 'Avanos', category: 'Kasaba', duration: 90, cost: 0, description: 'Kızılırmak kıyısında çömlek atölyeleriyle ünlü kasaba.' },
      { id: 'urgup', name: 'Ürgüp', wiki: 'Ürgüp', category: 'Kasaba', duration: 120, cost: 0, description: 'Taş konaklar, şarap evleri ve Üç Güzeller peri bacaları.' },
    ],
  },
]

export const findCity = (id) => cities.find((c) => c.id === id)
