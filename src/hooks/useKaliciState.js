import { useEffect, useState } from 'react'

// DENEY 5: useState gibi çalışan, ama değeri localStorage'da saklayan özel hook.
// Kullanım: const [todolar, setTodolar] = useKaliciState('wt-lab3-todolar', ORNEK_TODOLAR)
export function useKaliciState(anahtar, baslangic) {
  // DENEY 5 · ADIM 1:
  //   a) Tembel başlangıç: useState(() => { ... }) içinde
  //        localStorage.getItem(anahtar) null değilse JSON.parse ile döndürün, null ise baslangic.
  //        try/catch ile sarın: bozuk kayıtta baslangic dönsün.
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli !== null ? JSON.parse(kayitli) : baslangic
    } catch {
      return baslangic
    }
  })
  
  //   b) useEffect: deger değiştikçe localStorage.setItem(anahtar, JSON.stringify(deger))
  //      Bağımlılıklar: [anahtar, deger]
  useEffect(() => {

    try {
      localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch {
      // Depolama hatası olursa sessizce geç
    }
  }, [anahtar, deger])
  return [deger, setDeger]
}