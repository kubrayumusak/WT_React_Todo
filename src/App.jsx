//import { useState } from 'react'
import TodoOge from './bilesenler/TodoOge.jsx'
import { ORNEK_TODOLAR } from './ornek-veri.js'
import { yeniKimlik } from './kimlik.js'
import EklemeFormu from './bilesenler/EklemeFormu.jsx'
// DENEY 3 · ADIM 2: import EklemeFormu from './bilesenler/EklemeFormu.jsx'
// DENEY 4 · ADIM 1: import FiltreCubugu, { filtrele } from './bilesenler/FiltreCubugu.jsx'
import FiltreCubugu, { filtrele } from './bilesenler/FiltreCubugu.jsx'
// DENEY 5 · ADIM 2: 
import { useKaliciState } from './hooks/useKaliciState.js'
// DENEY 5 · ADIM 3: useEffect'i de react'ten import edin
import { useState, useEffect } from 'react'

export default function App() {
  // DENEY 3 · ADIM 1: aşağıdaki satırı state'e çevirin:
  const [todolar, setTodolar] = useKaliciState('wt-lab3-todolar',ORNEK_TODOLAR)
  // DENEY 5 · ADIM 2: useState'i useKaliciState('wt-lab3-todolar', ORNEK_TODOLAR) ile değiştirin
  //const todolar = ORNEK_TODOLAR

  // DENEY 4 · ADIM 1: filtre state'i: 
  const [filtre, setFiltre] = useState('tumu')

  // DENEY 4 · ADIM 2: türetilmiş değerler (yeni state AÇMAYIN)
  //   kalan      = tamamlanmamış görev sayısı
  //   tamamlanan = todolar.length - kalan
  //   gorunen    = filtrele(todolar, filtre)
  const kalan = todolar.filter((t) => !t.tamamlandi).length
  const tamamlanan = todolar.length - kalan
  const gorunen = filtrele(todolar, filtre)

  //const gorunen = todolar

  // DENEY 5 · ADIM 3: sekme başlığı effect'i
  //   kalan > 0 ise "(2) Yapılacaklar", değilse "Yapılacaklar"
  useEffect(() => {
    document.title = kalan > 0 ? `(${kalan}) Yapılacaklar` : 'Yapılacaklar'
  }, [kalan])


  // DENEY 3 · ADIM 2: ekle(metin) → listenin SONUNA { id: yeniKimlik(), metin, tamamlandi: false }
  function ekle(metin) {
    const yeniGorev = { id: yeniKimlik(), metin, tamamlandi: false }
    setTodolar((liste) => [...liste, yeniGorev])
  }
  
  // DENEY 3 · ADIM 4: degistir(id) → o görevin tamamlandi değerini tersine çevir (map)
  function degistir(id) {
    setTodolar((liste) =>
      liste.map((t) =>
        t.id === id ? { ...t, tamamlandi: !t.tamamlandi } : t
      )
    )
  }
  // DENEY 3 · ADIM 5: sil(id)      → o görevi listeden çıkar (filter)
  function sil(id) {
    setTodolar((liste) => liste.filter((t) => t.id !== id))
  }
  // DENEY 4 · ADIM 4: temizle()    → tamamlananları listeden çıkar
  // EK GÖREV:         guncelle(id, metin) → o görevin metnini değiştir
  function temizle() {
  setTodolar((liste) => liste.filter((t) => !t.tamamlandi))
  }
  function guncelle(id, YeniMetin) {
    const temizMetin = YeniMetin.trim()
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
        {/* DENEY 2 · ADIM 4: konsoldaki uyarıyı okuyun, sonra TodoOge'ye key={todo.id} verin */}
        {/* DENEY 3: onDegistir={degistir} onSil={sil} prop'larını ekleyin */}
        {gorunen.map((todo) => (
          <TodoOge key={todo.id} todo={todo} onDegistir={degistir} onSil={sil} onGuncelle={guncelle}/>
        ))}
      </ul>
    )
  }

  return (
    <main className="kutu">
      <header className="ust">
        <p className="ust-kas">WEB TEKNOLOJİLERİ · LABORATUVAR 3</p>
        <h1>Yapılacaklar Kübra Yumuşak</h1>
        {/* DENEY 4 · ADIM 2: "{kalan} görev kaldı · {tamamlanan} tamamlandı" yazsın */}
        <p className="ozet">{kalan} görev kaldı · {tamamlanan} tamamlandı</p>
      </header>

      {/* DENEY 3 · ADIM 2: */}
      {<EklemeFormu onEkle={ekle} /> }

      {/* DENEY 4 · ADIM 3: <FiltreCubugu filtre={filtre} onDegis={setFiltre}
            sayilar={{ tumu: todolar.length, aktif: kalan, tamam: tamamlanan }} /> */}
      <FiltreCubugu
        filtre={filtre}
        onDegis={setFiltre}
        sayilar={{ tumu: todolar.length, aktif: kalan, tamam: tamamlanan }}
      />

      {icerik}

      {/* DENEY 4 · ADIM 4: iki düğme
            "Tamamlananları temizle" → onClick={temizle}, tamamlanan 0 ise disabled
            "Örnek veriye dön"       → onClick={() => setTodolar(ORNEK_TODOLAR)} */}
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
