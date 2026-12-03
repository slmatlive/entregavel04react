import { useEffect, useState } from 'react'

export default function Relogio() {
  const [segundos, setSegundos] = useState(0)
  useEffect(() => {
    const inicio = Date.now()
    const intervalo = window.setInterval(() => setSegundos(Math.floor((Date.now() - inicio) / 1000)), 1000)
    return () => window.clearInterval(intervalo)
  }, [])
  const minutos = Math.floor(segundos / 60)
  const resto = String(segundos % 60).padStart(2, '0')
  return (
    <p className="text-sm text-muted">Tempo nesta página <span className="ml-1 font-semibold tabular-nums">{minutos}:{resto}</span>
    </p>
  )
}
