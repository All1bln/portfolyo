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
//   rol           Projedeki rolün
//   detay         Ayrıntı penceresinde açıklamanın altında görünen ek paragraf
//   ozellikler    Öne çıkanlar: string ya da { baslik, metin } dizisi.
//                 Doluysa proje geniş "öne çıkan" kart olarak gösterilir.
//   gorsel        '/images/<dosya>' (public/images içinde)
//   link          Dış bağlantı

export const kategoriler = [
  { id: 'tumu', ad: 'Tümü' },
  { id: 'yazilim', ad: 'Yazılım' },
  { id: 'oyun', ad: 'Oyun' },
  { id: 'veri', ad: 'Veri' },
]

export const projeler = [
  {
    baslik: 'MediZeyn: Sağlık Profesyonelleri Topluluk Platformu',
    kategori: 'yazilim',
    durum: 'Yayına hazırlık sürüyor',
    durumTonu: 'sari',
    aciklama:
      "Türkiye'deki sağlık profesyonellerinin birbirini bulup iletişim kurabildiği bir dernek platformu. Herkese açık tanıtım sitesi, yalnızca onaylı üyelerin girebildiği üye alanı ve yönetim panelinden oluşuyor.",
    detay: 'Geliştirmenin büyük kısmı bitti, yayına hazırlık sürüyor.',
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
    link: '',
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
    baslik: 'Lost in Mind: Chapter 1',
    kategori: 'oyun',
    aciklama:
      'Unreal Engine 5 ile geliştirilen psikolojik korku ve hayatta kalma oyunu.',
    teknolojiler: ['Unreal Engine 5', 'Oyun Geliştirme'],
    gorsel: '/images/lost-in-mind.png',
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
