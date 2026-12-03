import { useState } from 'react'

export default function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState(false)
  function enviar(evento) {
    evento.preventDefault()
    if (!texto.trim()) { setErro(true); return }
    onAdicionar(texto.trim())
    setTexto('')
    setErro(false)
  }
  return (
    <form
      onSubmit={enviar}
      noValidate
      className="border-b border-rule pb-6"
    >
      <label htmlFor="nova" className="text-sm font-semibold">Nova tarefa</label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          id="nova"
          value={texto}
          aria-invalid={erro}
          aria-describedby={erro ? 'aviso' : undefined}
          className="min-w-0 flex-1 rounded border border-rule bg-surface px-3 py-2.5"
          onChange={(e) => { setTexto(e.target.value); setErro(false) }}
        />
        <button className="rounded bg-accent px-5 py-2.5 font-semibold text-white">Adicionar</button>
      </div>
      {erro && <p
        role="alert"
        id="aviso"
        className="mt-2 text-red-800"
      >Escreva uma tarefa.</p>}
    </form>
  )
}
