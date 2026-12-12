import { baglantilar } from '../data/iletisim'

function Hero() {
  return (
    <section className="giris">
            <div className="giris-metin">
        <p className="giris-selam">Merhaba, ben</p>
        <h1 className="gradyan">Aliekber Bilen</h1>
        <h2>Yazılım Geliştirici & Veri Analisti</h2>
        <p className="giris-aciklama">
          Soyadımın hakkını vererek veri analizi ve oyun geliştirme alanlarında kendimi geliştirmeye devam ediyorum.
        </p>
        <div className="giris-butonlar">
          <a href="#projeler" className="buton">
            Projelerime Bak
          </a>
          <a href="#iletisim" className="buton buton-ikincil">
            İletişime Geç
          </a>
        </div>
        <ul className="giris-sosyal" aria-label="Profillerim">
          {baglantilar
            .filter((b) => !b.link.startsWith('mailto:'))
            .map((b) => (
              <li key={b.ad}>
                <a href={b.link} target="_blank" rel="noreferrer">
                  {b.ad}
                  <span className="sr-only"> (yeni sekmede açılır)</span>
                </a>
              </li>
            ))}
        </ul>
      </div>

      <div className="giris-foto">
        <div className="foto-halka">
          <img src="/images/profil.jpeg" alt="Aliekber Bilen" />
        </div>
      </div>

      <a href="#hakkimda" className="asagi-ok" aria-label="Hakkımda bölümüne in">
        <span aria-hidden="true" />
      </a>
    </section>
  )
}

export default Hero