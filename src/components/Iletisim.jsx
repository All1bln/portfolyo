import { baglantilar } from '../data/iletisim'

function Iletisim() {
  return (
    <section className="bolum" id="iletisim">
      <h2 className="bolum-baslik">İletişim</h2>
      <p className="iletisim-aciklama">
        Bir proje fikrin ya da sorun varsa bana aşağıdaki yollardan ulaşabilirsin.
      </p>

      <ul className="iletisim-listesi">
        {baglantilar.map((b) => (
          <li key={b.ad}>
            <a
              href={b.link}
              target={b.link.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
            >
              <span className="iletisim-ad">{b.ad}</span>
              <span className="iletisim-deger">{b.deger}</span>
              <span className="iletisim-ok" aria-hidden="true">
                →
              </span>
              {!b.link.startsWith('mailto:') && (
                <span className="sr-only"> (yeni sekmede açılır)</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Iletisim
