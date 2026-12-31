// Portföydeki projeler. Yeni projeyi listenin başına ekle.
//
// Zorunlu alanlar:
//   baslik        Kartın başlığı (benzersiz olmalı)
//   aciklama      Kartta görünen kısa açıklama (1-2 cümle)
//   teknolojiler  Etiket olarak gösterilen string dizisi
//   kategori      Filtre için: 'yazilim' | 'oyun' | 'veri'
//
// İsteğe bağlı alanlar:
//   durum         Rozet metni, ör. 'Çalışan prototip (v2)'
//   durumTonu     Rozet rengi: 'yesil' | 'sari' | 'mavi' (varsayılan 'mavi')
//   tarih         Ör. 'Aralık 2026'
//   kodAdi        Ör. 'Jarvis'
//   altBaslik     Başlığın altında görünen tür/teknoloji satırı
//   rol           Projedeki rolün
//   detay         Ayrıntı penceresinde açıklamanın altında görünen ek paragraf
//   ozellikler    Öne çıkanlar: string ya da { baslik, metin } dizisi.
//                 Doluysa proje geniş "öne çıkan" kart olarak gösterilir.
//   gorsel        '/images/<dosya>' (public/images içinde)
//   link          Dış bağlantı ("Projeyi Gör")
//   linkMetni     Dış bağlantının metni (varsayılan 'Projeyi Gör')
//   vitrin        true ise kart tam genişlikte, vurgulu bir panelle gösterilir
//   kisaAd, tamAd Vitrin panelinde büyük yazılan ad ve açılımı
//   alinti        { metin, kaynak }: vitrin panelinde ve ayrıntı penceresinde alıntı
//   video         YouTube adresi; kartta bağlantı, ayrıntı penceresinde gömülü video
//   videoMetni    Video bağlantısının metni (varsayılan 'Videoyu izle')

export const kategoriler = [
  { id: 'tumu', ad: 'Tümü' },
  { id: 'yazilim', ad: 'Yazılım' },
  { id: 'oyun', ad: 'Oyun' },
  { id: 'veri', ad: 'Veri' },
]

export const projeler = [
  {
    baslik: 'CERTAIN: Avrupa Çocuk Böbrek Nakli Kayıt Sistemi',
    vitrin: true,
    kisaAd: 'CERTAIN',
    tamAd: 'Cooperative European Paediatric Renal TransplAnt INitiative',
    kategori: 'veri',
    durum: 'Uluslararası kayıt sistemi',
    durumTonu: 'mavi',
    altBaslik:
      'Veri analisti · İstinye Üniversitesi Liv Hospital Bahçeşehir, Organ Nakli Bölümü',
    aciklama:
      "Prof. Dr. Mehmet Taşdemir ile birlikte, hastanemizin verilerini Avrupa'nın çocuk böbrek nakli kayıt sistemi CERTAIN'e girdim.",
    rol: 'Veri analisti olarak hastanemizdeki nakil verilerinin toplanmasında ve CERTAIN kayıt sistemine girilmesinde görev aldım.',
    detay:
      'CERTAIN, Avusturya, Almanya ve İsviçre Çocuk Nefrolojisi Derneği (GPN) tarafından kurulan, çocuk böbrek nakli alanında Avrupa çapında bir kayıt sistemi ve akademik araştırma ağı. Böbrek nakli olan çocukların kısa ve uzun dönem sonuçlarını izliyor; bu veriler klinik araştırma, kalite güvencesi ve hasta bakımını iyileştirmek için kullanılıyor.',
    ozellikler: [
      {
        baslik: 'Avrupa çapında ağ',
        metin:
          'Veriler, çok sayıda çocuk nefrolojisi ve nakil merkezinin ortak kullandığı web tabanlı bir kayıt sistemine giriliyor.',
      },
      {
        baslik: 'Uzun dönem takip',
        metin: 'Sistem, böbrek nakli olan çocukların kısa ve uzun dönem sonuçlarını izliyor.',
      },
      {
        baslik: 'Araştırma ve kalite',
        metin:
          'Kayıtlar klinik araştırma, kalite güvencesi ve hasta bakımını iyileştirmek için kullanılıyor.',
      },
      {
        baslik: 'Klinisyenle birlikte',
        metin: 'Veri girişini Prof. Dr. Mehmet Taşdemir ile birlikte yürüttüm.',
      },
    ],
    alinti: {
      metin:
        "… verilerimizin toplanmasında büyük emeği olan ve CERTAIN kayıt sisteminde hayati öneme sahip olan sevgili Ali Ekber Bilen'e …",
      kaynak: 'Prof. Dr. Mehmet Taşdemir, teşekkür paylaşımından',
    },
    teknolojiler: [
      'Veri Analizi',
      'Klinik veri girişi',
      'Uluslararası kayıt sistemi',
      'Çocuk böbrek nakli',
    ],
    link: 'https://certain-registry.kikli.uni-heidelberg.de/',
    linkMetni: "CERTAIN'in sitesi",
  },
  {
    baslik: 'Karaciğer Nakli Enfeksiyon Veritabanı',
    kategori: 'veri',
    aciklama:
      "Daha önce oluşturduğum Karaciğer Nakli Veritabanı'na ek olarak, karaciğer nakilli yetişkin hastalarda enfeksiyon verilerini tarayıp topladım. Excel'de 550 hasta ve 110 parametreden oluşan bir veritabanı oluşturdum.",
    teknolojiler: ['Veri Analizi', 'Veri toplama', 'Excel', 'Karaciğer nakli'],
    link: '',
  },
  {
    baslik: 'Kas Gücü ve El Tremoru Veritabanı',
    kategori: 'veri',
    aciklama:
      '6 yaşından büyük çocuk böbrek nakli hastalarında kas gücünü ve ellerdeki titremeyi (tremor) ölçmek için Google Sheets üzerinde bir veritabanı oluşturdum. Veritabanında yaklaşık 50-60 hasta ve 10-20 parametre bulunuyor.',
    teknolojiler: ['Veri Analizi', 'Google Sheets', 'Excel', 'Çocuk böbrek nakli'],
    link: '',
  },
  {
    baslik: 'Reçete Ekranı: Hekim Adayları İçin Reçete ve İlaç Order Eğitim Modülü',
    altBaslik:
      'AiMed tıp eğitim platformu için geliştirilmiş, gerçeğe yakın reçete ve order simülasyonu',
    kategori: 'yazilim',
    durum: 'Teslim edildi, kullanımda',
    durumTonu: 'yesil',
    aciklama:
      "Reçete Ekranı, tıp öğrencilerinin ve hekim adaylarının vaka üzerinde reçete yazmayı pratik edebildiği bir web modülüdür. Ayaktan hastalar için reçete, yatan hastalar için ilaç order'ı yazılabilir.",
    detay:
      'AiMed platformunun vaka akışına "Reçete" adımı olarak gömülür. Kendi sunucusunda çalışır ve AiMed\'in kodunu ya da veritabanını değiştirmeyi gerektirmez. Proje müşteriye teslim edildi ve kullanıma alındı.',
    rol: 'Projeyi tek başıma uçtan uca geliştirdim: gereksinim analizi, veritabanı şeması, klinik kural motoru, arayüz, AiMed entegrasyonu, dağıtım ve entegrasyon dokümantasyonu. Sağlık bilişimi alanındaki deneyimimi klinik iş akışlarının doğru modellenmesinde kullandım.',
    ozellikler: [
      {
        baslik: 'TİTCK/SGK uyumlu ilaç kataloğu',
        metin:
          'Barkod, ATC kodu, etken madde, reçete türü (Normal, Kırmızı, Yeşil, Mor, Turuncu) ve SGK EK-4/A geri ödeme bilgisi tutulur. Resmî Excel/CSV listeleri sisteme aktarılabilir.',
      },
      {
        baslik: 'Klinik karar destek motoru',
        metin:
          'Alerji ve çapraz reaksiyon kontrolü, 45 ilaç etkileşimi, mükerrer etken madde ve aynı ATC grubu uyarısı, böbrek yetmezliğine (eGFR) ve karaciğer yetmezliğine (Child-Pugh) göre doz uyarıları, 19 etken madde için pediatrik mg/kg/gün doz kontrolü.',
      },
      {
        baslik: 'Eğitime özel değerlendirme',
        metin:
          'Öğrenci yazarken uyarı görmez, hata yaparak öğrenir. Reçeteyi tamamladıktan sonra "Değerlendirme" sekmesinde hatalarını ve gerekçelerini görür.',
      },
      {
        baslik: 'Çift yönlü akıllı arama',
        metin:
          'İlaç ticari adla da etken maddeyle de aranabilir. Arama Türkçe karakterlere duyarsızdır, sonuçlar yazarken gelir ve klavyeyle seçilebilir.',
      },
      {
        baslik: 'İki ayrı klinik ekran',
        metin:
          'Ayaktan hastada reçete yazılır ve PDF olarak yazdırılır. Yatan hastada order verilir, doz ve saat güncellenir, gerekirse order durdurulur.',
      },
      {
        baslik: 'Güvenli ve kolay entegrasyon',
        metin:
          'Vaka verisi imzalı, tek kullanımlık bağlantıyla (JWT) gelir. Öğrenci yalnızca kendi vakasını görür; bu kural sunucu tarafında da uygulanır. PHP, Node.js, Python ve C# için bağımlılık gerektirmeyen hazır bağlantı yardımcıları bulunur. Modül iframe içinden ana sayfaya olay bildirir (postMessage) ve sonuçlar bir API ile alınabilir.',
      },
    ],
    teknolojiler: [
      'TypeScript',
      'React 18',
      'Fastify 5',
      'PostgreSQL 16 (pg_trgm)',
      'Docker Compose',
      'JWT (HS256)',
      'Vite',
      'Tailwind CSS 4',
    ],
    link: '',
  },
  {
    baslik: 'MediZeyn: Sağlık Profesyonelleri Topluluk Platformu',
    kategori: 'yazilim',
    durum: 'Yayında',
    durumTonu: 'yesil',
    tarih: 'Aralık 2026',
    aciklama:
      "Türkiye'deki sağlık profesyonellerinin birbirini bulup iletişim kurabildiği bir dernek platformu. Herkese açık tanıtım sitesi, yalnızca onaylı üyelerin girebildiği üye alanı ve yönetim panelinden oluşuyor.",
    detay:
      'Aralık 2026 sonunda VDS sunucusunda yayına aldım. Site medizeyn.com adresinde HTTPS ile açılıyor; alan adlı e-posta da SPF, DKIM ve DMARC kayıtlarıyla çalışıyor.',
    rol: 'Projeyi tek başıma geliştiriyorum. İhtiyaç analizi, veritabanı tasarımı, backend, frontend, yönetim paneli, güvenlik ve sunucu kurulumu bende.',
    ozellikler: [
      'Üyelik birkaç adımda ilerliyor: başvuru, e-posta doğrulama, referans üye eşleştirme ve yönetici onayı',
      'Üye rehberi filtrelenebiliyor ve gizlilik tercihleri sunucu tarafında uygulanıyor',
      'Duyuru ve etkinlik sisteminde katılım takibi ve e-posta bildirimleri var',
      'Fotoğraf albümlerindeki görseller yönetici onayından geçiyor, otomatik küçültülüyor ve EXIF bilgileri temizleniyor',
      'Üyelerin illere göre dağılımı etkileşimli Türkiye haritasında görünüyor',
      'Rol tabanlı yönetim panelinde zorunlu 2FA, işlem kayıtları ve raporlar bulunuyor',
      'KVKK uyumu için üyeler verilerini indirebiliyor, hesaplarını silebiliyor ve saklama süresi dolan veriler otomatik siliniyor',
      'Güvenlik tarafında şifreli günlük yedek, CAPTCHA, istek sınırlama ve otomatik testler var',
    ],
    teknolojiler: [
      'Laravel 13',
      'PHP 8.5',
      'Inertia.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Filament 5',
      'MySQL 8.4',
      'Pest',
      'Nginx',
      'Ubuntu',
    ],
    link: 'https://medizeyn.com',
    linkMetni: 'medizeyn.com',
  },
  {
    baslik: 'Görme Engelliler İçin Türkçe Sesli Asistan',
    kategori: 'yazilim',
    kodAdi: 'Jarvis',
    durum: 'Çalışan prototip (v2)',
    durumTonu: 'yesil',
    tarih: 'Aralık 2026',
    aciklama:
      'Kişisel bir sesli asistan olarak başlayan bu projeyi, görme engelli ve az gören kullanıcılar için bir sağlık ve erişilebilirlik ürününe dönüştürdüm.',
    detay:
      "Türkiye'de yaklaşık 1 milyon kişi görme güçlüğü yaşıyor. Mevcut çözümler çoğunlukla telefon kamerasıyla nesneleri anlatmaya odaklanıyor. Bu proje ise bilgisayar kullanımına ve Türkçeye odaklanıyor.",
    ozellikler: [
      {
        baslik: 'Bilgisayarı sesle yönetme',
        metin:
          'Windows UI Automation ile düğmelere adıyla tıklama, pencere geçişi, odak bilgisi ve erişilebilir olmayan ekranları sesli anlatma',
      },
      {
        baslik: 'Ekran okuyucu uyumu',
        metin:
          'NVDA ve JAWS ile birlikte çalışır. Konuşma cümle cümle okunur ve istenince kesilebilir.',
      },
      {
        baslik: 'İlaç karekodu okuma',
        metin:
          'Son kullanma tarihi ve parti numarası İTS karekodundan kesin olarak okunur, yapay zekâ tahminine bırakılmaz.',
      },
      {
        baslik: 'Belge ve görüntü okuma',
        metin:
          'txt, pdf ve docx dosyalarını okur, kaldığı yerden devam eder. Ekranı, kamera görüntüsünü, parayı ve renkleri anlatır.',
      },
      {
        baslik: 'Gizlilik odaklı mimari',
        metin:
          'Yapay zekâ kullanıcının kendi cihazında yerel model olarak çalışır. Bu yapı sağlık verisi açısından KVKK uyumunu kolaylaştırır.',
      },
      {
        baslik: 'Telefon prototipi',
        metin: 'TalkBack uyumlu, PIN korumalı web arayüzü',
      },
      {
        baslik: 'Erişilebilir tasarım dili',
        metin:
          "Görmeye dayalı ifade ve acıma dili kullanmaz, ilaç dozu önermez, acil durumda 112'ye yönlendirir.",
      },
    ],
    teknolojiler: [
      'Yerel LLM (GPU)',
      'Windows UI Automation',
      'NVDA/JAWS entegrasyonu',
      'OCR',
      'Karekod (GS1/İTS) çözümleme',
      'Web tabanlı mobil arayüz',
    ],
    link: '',
  },
  {
    baslik: 'Soul Poker',
    kategori: 'oyun',
    durum: 'Geliştiriliyor',
    durumTonu: 'mavi',
    aciklama:
      '2D pixel art tarzında bir kart oyunu. Team Maniac Studios bünyesinde geliştiriliyor.',
    teknolojiler: ['Oyun Geliştirme', 'Pixel Art'],
    gorsel: '/images/soul-poker.jpg',
    link: 'https://www.teammaniacstudios.com/',
  },
  {
    baslik: 'Lost in Mind',
    altBaslik: "Hikâye odaklı hayatta kalma korku FPS'i · Unreal Engine 5 (C++) · Team Maniac",
    kategori: 'oyun',
    durum: 'Geliştiriliyor',
    durumTonu: 'mavi',
    aciklama:
      'Lost in Mind, oyuncuyu gerçekle zihnin arasındaki çizginin bulanıklaştığı bir dünyaya sürükleyen, hikâye odaklı bir birinci şahıs hayatta kalma korku oyunu.',
    rol: "Team Maniac'ın kurucu ortaklarından biriyim ve yaklaşık bir yıldır ekiple birlikte oyunu geliştiriyoruz. Projenin yönüne dair kararlarda yer alıyorum, yazılımcı olarak da oynanış sistemlerini C++ ile tasarlayıp geliştiriyorum.",
    ozellikler: [
      {
        baslik: 'Modüler etkileşim altyapısı',
        metin:
          'Kapı, çekmece, eşya alma ve inceleme gibi etkileşimler tek bir bileşenle kuruluyor. Tasarımcılar kod yazmadan editörden yeni etkileşimler ekleyebiliyor.',
      },
      {
        baslik: 'Envanter, ekipman ve crafting',
        metin: 'Oyuncu eşya topluyor, kuşanıyor ve yeni eşyalar üretebiliyor.',
      },
      {
        baslik: 'Yakın dövüş ve ateşli silahlar',
        metin: 'Hafif ve ağır vuruşlu balta, savunma ve tabanca nişan alma var.',
      },
      {
        baslik: 'Düşman yapay zekâsı',
        metin:
          'Düşmanlar sese tepki veriyor. Açık bir TV ya da oyuncunun çıkardığı gürültü onları çekebiliyor.',
      },
      {
        baslik: 'Anlatı ve kayıt sistemi',
        metin: 'Hikâye ilerleyişi, notlar ve dünyanın durumu kaydediliyor.',
      },
      {
        baslik: 'Dinamik nişangah ve zoom',
        metin:
          'Nişangah hareket, ateş ve hedefe göre tepki veriyor. Sağ tıkla hafif bir yakınlaştırma yapılabiliyor.',
      },
    ],
    teknolojiler: ['Unreal Engine 5', 'C++', 'Oyun Geliştirme'],
    gorsel: '/images/lost-in-mind.png',
    video: 'https://www.youtube.com/watch?v=TXLfZFiXU1Q',
    videoMetni: "Teaser'ı izle",
    link: 'https://store.steampowered.com/app/5309370/LOST_IN_MIND_Chapter_1/',
  },
  {
    baslik: 'Portföy Sitem',
    kategori: 'yazilim',
    aciklama: 'Şu an baktığın site. React ve Vite ile sıfırdan kodladım.',
    teknolojiler: ['React', 'Vite', 'CSS', 'HTML', 'JavaScript'],
    gorsel: '/images/portfoy.png',
    link: '',
  },
  {
    baslik: 'Karaciğer Nakli Veritabanı',
    kategori: 'veri',
    aciklama:
      '600 karaciğer nakilli hastanın bulunduğu 250 parametreli bir veritabanı oluşturdum ve geliştirdim. Google Documents ve Excel kullanarak verileri analize hazır hale getirdim.',
    teknolojiler: ['Veri Analizi', 'Google Documents', 'Excel'],
    link: '',
  },
  {
    baslik: 'Böbrek Nakli Veritabanı',
    kategori: 'veri',
    aciklama:
      '2000 parametreli, 200 böbrek nakilli hastanın bulunduğu bir veritabanını oluşturdum ve doldurdum. Google Documents kullanarak verileri analize hazır hale getirdim.',
    teknolojiler: ['Veri Analizi', 'Google Documents'],
    link: '',
  },
]
