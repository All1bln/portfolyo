import { useEffect, useRef, useState } from 'react'
import Belir from './Belir'
import { kategoriler, projeler } from '../data/projeler'
import './Projeler.css'

// Kartta gösterilen en fazla öne çıkan ve teknoloji sayısı.
// Geri kalanı "Tüm ayrıntılar" penceresinde görünür.
const KART_OZELLIK = 3
const KART_ETIKET = 6

function kategoriAdi(id) {
  return kategoriler.find((k) => k.id === id)?.ad ?? ''
}

function TikIkonu() {
  return (
    <svg className="tik" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M4 10.5l3.5 3.5L16 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DurumRozeti({ proje }) {
  if (!proje.durum) return null
  return (
    <span className={`durum-rozeti durum-${proje.durumTonu ?? 'mavi'}`}>
      <span className="durum-nokta" aria-hidden="true" />
      {proje.durum}
    </span>
  )
}

function MetaSatiri({ proje }) {
  const parcalar = [
    proje.kodAdi && `Kod adı: ${proje.kodAdi}`,
    proje.tarih,
  ].filter(Boolean)

  return (
    <div className="proje-meta">
      <span className="proje-kategori">{kategoriAdi(proje.kategori)}</span>
      <DurumRozeti proje={proje} />
      {parcalar.map((p) => (
        <span key={p} className="proje-meta-metin">
          {p}
        </span>
      ))}
    </div>
  )
}

function Etiketler({ liste, kalan = 0 }) {
  return (
    <ul className="proje-etiketler" aria-label="Kullanılan teknolojiler">
      {liste.map((tek) => (
        <li key={tek}>{tek}</li>
      ))}
      {kalan > 0 && (
        <li className="etiket-kalan">
          +{kalan}
          <span className="sr-only"> teknoloji daha</span>
        </li>
      )}
    </ul>
  )
}

function Ozellik({ ozellik }) {
  if (typeof ozellik === 'string') {
    return (
      <li>
        <TikIkonu />
        <span>{ozellik}</span>
      </li>
    )
  }
  return (
    <li>
      <TikIkonu />
      <span>
        <strong>{ozellik.baslik}:</strong> {ozellik.metin}
      </span>
    </li>
  )
}

function youtubeKimligi(adres) {
  try {
    const url = new URL(adres)
    if (url.hostname === 'youtu.be') return url.pathname.slice(1)
    if (url.hostname.endsWith('youtube.com')) return url.searchParams.get('v')
  } catch {
    return null
  }
  return null
}

function VideoBaglantisi({ proje }) {
  if (!proje.video) return null
  return (
    <a className="proje-baglanti" href={proje.video} target="_blank" rel="noreferrer">
      <span aria-hidden="true">▶ </span>
      {proje.videoMetni ?? 'Videoyu izle'}
      <span className="sr-only"> (yeni sekmede açılır)</span>
    </a>
  )
}

function GomuluVideo({ proje }) {
  const kimlik = proje.video && youtubeKimligi(proje.video)
  if (!kimlik) return null
  return (
    <div className="proje-video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(kimlik)}`}
        title={`${proje.baslik}: ${proje.videoMetni ?? 'video'}`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  )
}

function DisBaglanti({ link, metin = 'Projeyi Gör' }) {
  if (!link) return null
  return (
    <a className="proje-baglanti" href={link} target="_blank" rel="noreferrer">
      {metin}
      <span aria-hidden="true"> →</span>
      <span className="sr-only"> (yeni sekmede açılır)</span>
    </a>
  )
}

function Alinti({ alinti }) {
  if (!alinti) return null
  return (
    <figure className="proje-alinti">
      <blockquote>
        <p>“{alinti.metin}”</p>
      </blockquote>
      {alinti.kaynak && <figcaption>{alinti.kaynak}</figcaption>}
    </figure>
  )
}

function VitrinPaneli({ proje }) {
  return (
    <div className="vitrin-panel">
      <p className="vitrin-ust">Öne çıkan çalışma</p>
      <p className="vitrin-ad" aria-hidden="true">
        {proje.kisaAd}
      </p>
      {proje.tamAd && (
        <p className="vitrin-tam-ad" lang="en">
          {proje.tamAd}
        </p>
      )}
      <Alinti alinti={proje.alinti} />
    </div>
  )
}

function ProjeKart({ proje, ac }) {
  const ozellikler = proje.ozellikler ?? []
  const onizleme = ozellikler.slice(0, KART_OZELLIK)
  const kalanOzellik = ozellikler.length - onizleme.length
  const etiketler = proje.teknolojiler.slice(0, KART_ETIKET)
  const kalanEtiket = proje.teknolojiler.length - etiketler.length

  return (
    <article className={proje.vitrin ? 'proje-kart vitrin' : 'proje-kart'}>
      {proje.vitrin ? (
        <VitrinPaneli proje={proje} />
      ) : proje.gorsel ? (
        <div className="proje-gorsel-kutu">
          <img className="proje-gorsel" src={proje.gorsel} alt="" loading="lazy" />
        </div>
      ) : (
        <div
          className={`proje-gorsel-kutu proje-gorsel-yer kategori-${proje.kategori}`}
          aria-hidden="true"
        >
          <span>{proje.baslik.charAt(0)}</span>
        </div>
      )}

      <div className="proje-icerik">
        <MetaSatiri proje={proje} />
        <h3>{proje.baslik}</h3>
        {proje.altBaslik && <p className="proje-alt-baslik">{proje.altBaslik}</p>}
        <p className="proje-aciklama">{proje.aciklama}</p>

        {proje.rol && (
          <p className="proje-rol">
            <span className="proje-rol-etiket">Rolüm</span>
            {proje.rol}
          </p>
        )}

        {onizleme.length > 0 && (
          <div className="kart-ozellikler">
            <h4>Öne çıkanlar</h4>
            <ul className="ozellik-listesi">
              {onizleme.map((o) => (
                <Ozellik key={typeof o === 'string' ? o : o.baslik} ozellik={o} />
              ))}
            </ul>
            {kalanOzellik > 0 && (
              <p className="ozellik-kalan">ve {kalanOzellik} özellik daha</p>
            )}
          </div>
        )}

        <Etiketler liste={etiketler} kalan={kalanEtiket} />

        <div className="proje-eylemler">
          <button type="button" className="detay-buton" onClick={() => ac(proje)}>
            Tüm ayrıntılar
            <span className="sr-only">: {proje.baslik}</span>
          </button>
          <VideoBaglantisi proje={proje} />
          <DisBaglanti link={proje.link} metin={proje.linkMetni} />
        </div>
      </div>
    </article>
  )
}

function ProjeDetay({ proje, kapat }) {
  const ref = useRef(null)
  const oncekiOdak = useRef(null)

  useEffect(() => {
    const pencere = ref.current
    if (proje && !pencere.open) {
      oncekiOdak.current = document.activeElement
      pencere.showModal()
    } else if (!proje && pencere.open) {
      pencere.close()
    }
  }, [proje])

  function kapaninca() {
    kapat()
    oncekiOdak.current?.focus?.()
  }

  return (
    <dialog
      ref={ref}
      className="proje-detay"
      aria-labelledby="proje-detay-baslik"
      onClose={kapaninca}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current.close()
      }}
    >
      {proje && (
        <div className="proje-detay-ic">
          <button
            type="button"
            className="kapat-buton"
            onClick={() => ref.current.close()}
            aria-label="Kapat"
          >
            <span aria-hidden="true">×</span>
          </button>

          {proje.video ? (
            <GomuluVideo proje={proje} />
          ) : (
            proje.gorsel && (
              <img className="proje-detay-gorsel" src={proje.gorsel} alt="" />
            )
          )}
          <MetaSatiri proje={proje} />
          <h3 id="proje-detay-baslik">{proje.baslik}</h3>
          {proje.altBaslik && <p className="proje-alt-baslik">{proje.altBaslik}</p>}
          <p className="proje-aciklama">{proje.aciklama}</p>
          {proje.detay && <p className="proje-aciklama">{proje.detay}</p>}
          <Alinti alinti={proje.alinti} />

          {proje.rol && (
            <p className="proje-rol">
              <span className="proje-rol-etiket">Rolüm</span>
              {proje.rol}
            </p>
          )}

          {proje.ozellikler?.length > 0 && (
            <>
              <h4>Öne çıkanlar</h4>
              <ul className="ozellik-listesi ozellik-listesi-tam">
                {proje.ozellikler.map((o) => (
                  <Ozellik key={typeof o === 'string' ? o : o.baslik} ozellik={o} />
                ))}
              </ul>
            </>
          )}

          <h4>Teknolojiler</h4>
          <Etiketler liste={proje.teknolojiler} />
          <div className="proje-eylemler">
            <VideoBaglantisi proje={proje} />
            <DisBaglanti link={proje.link} metin={proje.linkMetni} />
          </div>
        </div>
      )}
    </dialog>
  )
}

function Projeler() {
  const [filtre, setFiltre] = useState('tumu')
  const [secili, setSecili] = useState(null)

  const gorunen = projeler.filter(
    (p) => filtre === 'tumu' || p.kategori === filtre
  )

  return (
    <section className="bolum bolum-genis" id="projeler">
      <h2 className="bolum-baslik">Projeler</h2>

      <div className="filtre" role="group" aria-label="Projeleri alana göre süz">
        {kategoriler.map((k) => {
          const sayi =
            k.id === 'tumu'
              ? projeler.length
              : projeler.filter((p) => p.kategori === k.id).length
          if (sayi === 0) return null
          return (
            <button
              key={k.id}
              type="button"
              className="filtre-buton"
              aria-pressed={filtre === k.id}
              onClick={() => setFiltre(k.id)}
            >
              {k.ad}
              <span className="filtre-sayi">{sayi}</span>
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {gorunen.length} proje gösteriliyor
      </p>

      <div className="proje-izgara">
        {gorunen.map((proje, index) => (
          <Belir
            key={proje.baslik}
            gecikme={proje.vitrin ? 0 : (index % 3) * 120}
            sinif={proje.vitrin ? 'izgara-tam' : undefined}
          >
            <ProjeKart proje={proje} ac={setSecili} />
          </Belir>
        ))}
      </div>

      <ProjeDetay proje={secili} kapat={() => setSecili(null)} />
    </section>
  )
}

export default Projeler
