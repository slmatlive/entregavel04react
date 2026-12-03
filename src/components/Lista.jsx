export default function Lista({ tarefas, onAlternar, onExcluir }) {
  if (!tarefas.length) return <p className="py-5 text-muted">Sua lista está vazia. Adicione a primeira tarefa acima.</p>
  return (
    <ul className="divide-y divide-rule">{tarefas.map((tarefa) => (
      <li key={tarefa.id} className="flex items-center justify-between gap-4 py-4">
        <label className="flex min-w-0 items-center gap-3">
          <input
            type="checkbox"
            checked={tarefa.feita}
            onChange={() => onAlternar(tarefa.id)}
            className="size-5 shrink-0 accent-accent"
          />
          <span className={tarefa.feita ? 'break-words text-muted line-through' : 'break-words'}>{tarefa.texto}</span>
        </label>
        <button
          type="button"
          aria-label={`Excluir ${tarefa.texto}`}
          onClick={() => onExcluir(tarefa.id)}
          className="shrink-0 text-sm text-accent underline"
        >Excluir</button>
      </li>
  ))}</ul>
  )
}
