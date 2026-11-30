import { useEffect, useState } from 'react'
import TodoOge from './bilesenler/TodoOge.jsx'
import { ORNEK_TODOLAR } from './ornek-veri.js'
import { yeniKimlik } from './kimlik.js'
import EklemeFormu from './bilesenler/EklemeFormu.jsx'
import FiltreCubugu, { filtrele } from './bilesenler/FiltreCubugu.jsx'
import { useKaliciState } from './hooks/useKaliciState.js'

export default function App() {
  const [todolar, setTodolar] = useKaliciState('wt-lab3-todolar', ORNEK_TODOLAR)
  const [filtre, setFiltre] = useState('tumu')

  const kalan = todolar.filter((t) => !t.tamamlandi).length
  const tamamlanan = todolar.length - kalan
  const gorunen = filtrele(todolar, filtre)

  useEffect(() => {
    document.title = kalan > 0 ? `(${kalan}) Yapılacaklar` : 'Yapılacaklar'
  }, [kalan])

  function ekle(metin) {
    const yeniGorev = { id: yeniKimlik(), metin, tamamlandi: false }
    setTodolar((liste) => [...liste, yeniGorev])
  }

  function degistir(id) {
    setTodolar((liste) =>
      liste.map((t) =>
        t.id === id ? { ...t, tamamlandi: !t.tamamlandi } : t
      )
    )
  }

  function sil(id) {
    setTodolar((liste) => liste.filter((t) => t.id !== id))
  }

  function temizle() {
    setTodolar((liste) => liste.filter((t) => !t.tamamlandi))
  }

  function guncelle(id, yeniMetin) {
    const temizMetin = yeniMetin.trim()
    if (!temizMetin) {
      setTodolar((liste) => liste.filter((t) => t.id !== id))
      return
    }
    setTodolar((liste) =>
      liste.map((t) =>
        t.id === id ? { ...t, metin: temizMetin } : t
      )
    )
  }

  let icerik
  if (todolar.length === 0) {
    icerik = <p className="bos">Hiç görev yok. Yukarıdan ilk görevinizi ekleyin.</p>
  } else if (gorunen.length === 0) {
    icerik = <p className="bos">Bu filtrede görev yok.</p>
  } else {
    icerik = (
      <ul className="liste">
        {gorunen.map((todo) => (
          <TodoOge
            key={todo.id}
            todo={todo}
            onDegistir={degistir}
            onSil={sil}
            onGuncelle={guncelle}
          />
        ))}
      </ul>
    )
  }

  return (
    <main className="kutu">
      <header className="ust">
        <p className="ust-kas">WEB TEKNOLOJİLERİ · LABORATUVAR 3</p>
        <h1>Yapılacaklar Kübra Yumuşak</h1>
        <p className="ozet">{kalan} görev kaldı · {tamamlanan} tamamlandı</p>
      </header>

      <EklemeFormu onEkle={ekle} />

      <FiltreCubugu
        filtre={filtre}
        onDegis={setFiltre}
        sayilar={{ tumu: todolar.length, aktif: kalan, tamam: tamamlanan }}
      />

      {icerik}

      <footer className="alt">
        <button
          type="button"
          onClick={temizle}
          disabled={tamamlanan === 0}
        >
          Tamamlananları temizle
        </button>
        <button
          type="button"
          onClick={() => setTodolar(ORNEK_TODOLAR)}
        >
          Örnek veriye dön
        </button>
      </footer>
    </main>
  )
}