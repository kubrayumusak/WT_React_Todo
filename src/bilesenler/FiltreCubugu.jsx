const SECENEKLER = [
  { deger: 'tumu', ad: 'Tümü' },
  { deger: 'aktif', ad: 'Aktif' },
  { deger: 'tamam', ad: 'Tamamlanan' },
]

export default function FiltreCubugu({ filtre, onDegis, sayilar }) {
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

export function filtrele(todolar, filtre) {
  if (filtre === 'aktif') {
    return todolar.filter((t) => !t.tamamlandi)
  }
  if (filtre === 'tamam') {
    return todolar.filter((t) => t.tamamlandi)
  }
  return todolar
}