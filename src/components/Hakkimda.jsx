import { beceriKategorileri } from '../data/beceriler'

function Hakkimda() {
  return (
    <section className="bolum" id="hakkimda">
      <h2 className="bolum-baslik">Hakkımda</h2>

      <div className="hakkimda-icerik">
        <p>
          Ben Ali. Team Maniac Studios'un kurucu ortağı ve yazılım geliştiricisiyim.
          Oyun geliştirmenin yanında veri analizi ile de ilgileniyorum.
        </p>
        <p>
          Profesyonelliğim veri analiz üzerine ve 4 yıllık bir tecrübeye sahibim. Aynı zamanda oyun geliştirme de 1 yıllık tecrübeye sahibim. Unreal engine 5 ile oyun geliştirme konusunda kendimi geliştirmeye devam ediyorum. Ayrıca ekip yönetimi konusunda da deneyim sahibiyim.
          Çok kompleks veriler üzerinde çalışmış birisiyim. Projelerim kısmında daha detaylı görebilirsiniz. 
        </p>
      </div>

      <h3 className="alt-baslik" id="beceriler">Becerilerim</h3>
      <div className="beceri-izgara">
        {beceriKategorileri.map((kategori, i) => (
          <section
            key={kategori.baslik}
            className="beceri-kart"
            aria-labelledby={`beceri-kategori-${i}`}
          >
            <h4 id={`beceri-kategori-${i}`}>{kategori.baslik}</h4>
            <p>{kategori.aciklama}</p>
            <ul className="beceri-listesi">
              {kategori.beceriler.map((beceri) => (
                <li key={beceri}>{beceri}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

export default Hakkimda