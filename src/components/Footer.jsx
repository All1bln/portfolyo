import { baglantilar, menuLinkleri } from '../data/iletisim'

function Footer() {
  const yil = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-ic">
        <div className="footer-marka">
          <p className="footer-ad">
            <span className="gradyan">Aliekber Bilen</span>
          </p>
          <p className="footer-unvan">Yazılım Geliştirici & Veri Analisti</p>
        </div>

        <nav className="footer-menu" aria-label="Alt menü">
          {menuLinkleri.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.ad}
            </a>
          ))}
        </nav>

        <ul className="footer-baglantilar" aria-label="Bağlantılar">
          {baglantilar.map((b) => (
            <li key={b.ad}>
              <a
                href={b.link}
                target={b.link.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
              >
                {b.ad}
                {!b.link.startsWith('mailto:') && (
                  <span className="sr-only"> (yeni sekmede açılır)</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-alt-satir">
        <p>© {yil} Aliekber Bilen. Tüm hakları saklıdır.</p>
        <p>React ve Vite ile kodlandı.</p>
        <a href="#" className="footer-yukari">
          <span aria-hidden="true">↑ </span>Yukarı çık
        </a>
      </div>
    </footer>
  )
}

export default Footer
