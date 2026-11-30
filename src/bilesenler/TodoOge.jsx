import { useEffect, useRef, useState } from 'react'

export default function TodoOge({ todo, onDegistir, onSil, onGuncelle }) {
  const [duzenleniyor, setDuzenleniyor] = useState(false)
  const [taslakMetin, setTaslakMetin] = useState(todo.metin)
  const iptalRef = useRef(false)
  const inputRef = useRef(null)

  useEffect(() => {
    setTaslakMetin(todo.metin)
  }, [todo.metin])

  useEffect(() => {
    if (!duzenleniyor) return
    iptalRef.current = false
    const zamanlayici = setTimeout(() => {
      inputRef.current?.focus()
    }, 0)
    return () => clearTimeout(zamanlayici)
  }, [duzenleniyor])

  function kaydetVeyaSil() {
    if (iptalRef.current) {
      iptalRef.current = false
      return
    }
    const temiz = taslakMetin.trim()
    if (!temiz) {
      onSil(todo.id)
    } else if (temiz !== todo.metin) {
      onGuncelle?.(todo.id, temiz)
    }
    setDuzenleniyor(false)
  }

  function tusOlayi(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      kaydetVeyaSil()
    } else if (e.key === 'Escape') {
      iptalRef.current = true
      setTaslakMetin(todo.metin)
      setDuzenleniyor(false)
    }
  }

  return (
    <li className={todo.tamamlandi ? 'oge tamam' : 'oge'}>
      <input
        type="checkbox"
        checked={todo.tamamlandi}
        onChange={() => onDegistir(todo.id)}
        aria-label={`${todo.metin}: tamamlandı`}
      />

      {duzenleniyor ? (
        <input
          ref={inputRef}
          type="text"
          className="metin duzenle-girdi"
          value={taslakMetin}
          onChange={(e) => setTaslakMetin(e.target.value)}
          onKeyDown={tusOlayi}
          onBlur={kaydetVeyaSil}
          aria-label={`${todo.metin}: düzenle`}
        />
      ) : (
        <span
          className="metin"
          onDoubleClick={(e) => {
            e.stopPropagation()
            setTaslakMetin(todo.metin)
            setDuzenleniyor(true)
          }}
        >
          {todo.metin}
        </span>
      )}

      <button
        type="button"
        className="sil"
        onClick={() => onSil(todo.id)}
        aria-label={`${todo.metin}: sil`}
      >
        Sil
      </button>
    </li>
  )
}