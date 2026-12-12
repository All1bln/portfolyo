import { useEffect, useState } from 'react'
import { menuLinkleri } from '../data/iletisim'

function Navbar() {
  const [acik, setAcik] = useState(false)
  const [aktif, setAktif] = useState('')
  const [kaydirildi, setKaydirildi] = useState(() => window.scrollY > 20)

  useEffect(() => {
    const bolumler = menuLinkleri
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)

    const gozlemci = new IntersectionObserver(
      (girisler) => {
        girisler.forEach((giris) => {
          if (giris.isIntersecting) setAktif(giris.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    bolumler.forEach((b) => gozlemci.observe(b))

    const kaydirma = () => {
      setKaydirildi(window.scrollY > 20)
      if (window.scrollY < 200) setAktif('')
    }
    window.addEventListener('scroll', kaydirma, { passive: true })

    return () => {
      gozlemci.disconnect()
      window.removeEventListener('scroll', kaydirma)
    }
  }, [])

  useEffect(() => {
    if (!acik) return
    const kapat = (e) => {
      if (e.key === 'Escape') setAcik(false)
    }
    window.addEventListener('keydown', kapat)
    return () => window.removeEventListener('keydown', kapat)
  }, [acik])

  return (
    <header className={kaydirildi ? 'navbar kaydirildi' : 'navbar'}>
      <a href="#" className="logo" aria-label="Aliekber Bilen, sayfanın başına dön">
        <span className="gradyan" aria-hidden="true">
          AB
        </span>
        <span className="logo-ad" aria-hidden="true">
          Aliekber Bilen
        </span>
      </a>

      <button
        type="button"
        className="menu-buton"
        onClick={() => setAcik(!acik)}
        aria-expanded={acik}
        aria-controls="ana-menu"
        aria-label={acik ? 'Menüyü kapat' : 'Menüyü aç'}
      >
        <span aria-hidden="true">{acik ? '✕' : '☰'}</span>
      </button>

      <nav id="ana-menu" className={acik ? 'menu acik' : 'menu'} aria-label="Ana menü">
        {menuLinkleri.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={aktif === l.id ? 'aktif' : undefined}
            aria-current={aktif === l.id ? 'location' : undefined}
            onClick={() => setAcik(false)}
          >
            {l.ad}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
