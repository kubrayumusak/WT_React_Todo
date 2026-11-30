import { useState } from 'react'

export default function EklemeFormu({ onEkle }) {
  const [metin, setMetin] = useState('')

  function gonder(e) {
    e.preventDefault()
    const temiz = metin.trim()
    if (!temiz) return
    onEkle(temiz)
    setMetin('')
  }

  return (
    <form className="ekle" onSubmit={gonder}>
      <input
        type="text"
        value={metin}
        onChange={(e) => setMetin(e.target.value)}
        placeholder="Yeni görev, örn. Ekran görüntülerini al"
        maxLength={80}
        autoComplete="off"
        aria-label="Yeni görev"
      />
      <button type="submit" className="birincil" disabled={!metin.trim()}>
        Ekle
      </button>
    </form>
  )
}