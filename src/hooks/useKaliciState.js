import { useEffect, useState } from 'react'

export function useKaliciState(anahtar, baslangic) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli !== null ? JSON.parse(kayitli) : baslangic
    } catch {
      return baslangic
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch {
      // Depolama hatası durumunda sessizce geç
    }
  }, [anahtar, deger])

  return [deger, setDeger]
}