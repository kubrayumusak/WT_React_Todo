// DENEY 4: filtre düğmeleri. Seçili filtre üst bileşenin (App) state'indedir.
const SECENEKLER = [
  { deger: 'tumu', ad: 'Tümü' },
  { deger: 'aktif', ad: 'Aktif' },
  { deger: 'tamam', ad: 'Tamamlanan' },
]

export default function FiltreCubugu({ filtre, onDegis, sayilar }) {
  // DENEY 4 · ADIM 3: SECENEKLER'den birer <button> üretin (key={s.deger})
  //   - yazı: "Tümü (4)" gibi, sayı sayilar[s.deger]'den
  //   - aria-pressed={filtre === s.deger}  (seçili düğme koyu görünür)
  //   - onClick={() => onDegis(s.deger)}
  //return <nav className="filtre" aria-label="Görev filtresi"></nav>
  return (
    <div className="filtre" role="group" aria-label="Görev filtresi">
      <button
        type="button"
        className={filtre === 'tumu' ? 'aktif' : ''}
        aria-pressed={filtre === 'tumu'}
        onClick={() => onDegis('tumu')}
      >
        Tümü ({sayilar.tumu})
      </button>
      <button
        type="button"
        className={filtre === 'aktif' ? 'aktif' : ''}
        aria-pressed={filtre === 'aktif'}
        onClick={() => onDegis('aktif')}
      >
        Aktif ({sayilar.aktif})
      </button>
      <button
        type="button"
        className={filtre === 'tamam' ? 'aktif' : ''}
        aria-pressed={filtre === 'tamam'}
        onClick={() => onDegis('tamam')}
      >
        Tamamlanan ({sayilar.tamam})
      </button>
    </div>
  )
}

// DENEY 4 · ADIM 2: filtreye göre görünen listeyi döndürün
//   'aktif' → tamamlanmamışlar · 'tamam' → tamamlananlar · 'tumu' → hepsi
export function filtrele(todolar, filtre) {
  if (filtre === 'aktif') {
    return todolar.filter((t) => !t.tamamlandi)
  }
  if (filtre === 'tamam') {
    return todolar.filter((t) => t.tamamlandi)
  }
  return todolar
}
