import { useEffect, useState } from 'react'
import Moldura from './components/Moldura'
import Formulario from './components/Formulario'
import Lista from './components/Lista'
import Relogio from './components/Relogio'

const iniciais = [
  { id: 'leitura', texto: 'Revisar as anotações de aula', feita: false },
  { id: 'roteiro', texto: 'Organizar o roteiro de estudos', feita: false },
]
export default function App() {
  const [tarefas, setTarefas] = useState(iniciais)
  const pendentes = tarefas.filter((tarefa) => !tarefa.feita).length
  const resumo = pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`
  useEffect(() => {
    const anterior = document.title
    document.title = resumo
    return () => { document.title = anterior }
  }, [resumo])
  function adicionar(texto) {
    const nova = { id: crypto.randomUUID(), texto, feita: false }
    setTarefas((lista) => [...lista, nova])
  }
  function alternar(id) {
    setTarefas((lista) => lista.map((tarefa) => tarefa.id === id ? { ...tarefa, feita: !tarefa.feita } : tarefa))
  }
  function excluir(id) { setTarefas((lista) => lista.filter((tarefa) => tarefa.id !== id)) }
  return (
    <Moldura titulo="Caderno de tarefas" descricao="Anote o que precisa estudar e marque as tarefas concluídas.">
      <section className="max-w-3xl rounded-lg border border-rule bg-surface p-5 sm:p-7">
        <Formulario onAdicionar={adicionar} />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-3xl">Minha lista</h2>
          <p role="status" className="rounded-full bg-soft px-3 py-1 text-sm">{resumo}</p>
        </div>
        <Lista
          tarefas={tarefas}
          onAlternar={alternar}
          onExcluir={excluir}
        />
        <div className="mt-2 border-t border-rule pt-4">
          <Relogio />
        </div>
      </section>
    </Moldura>
  )
}
