# Caderno de tarefas

**Entregável 4 · Semana 11 · Lifting state up e useEffect**

Gerenciador de tarefas de estudo com lista compartilhada, título da aba sincronizado e relógio da sessão.

## Tecnologias

React 19, JavaScript com JSX, Vite 8, Tailwind CSS 4 com PostCSS e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- `App.jsx` coordena a lista, calcula as pendências e envia callbacks aos filhos.
- `Formulario.jsx` controla o texto que está sendo digitado e envia a nova tarefa ao pai. `Lista.jsx` recebe os dados e solicita alternância ou exclusão por callback.
- Um `useEffect` em `App` sincroniza `document.title` com a quantidade pendente. O cleanup restaura o valor anterior.
- `Relogio.jsx` inicia um `setInterval`, calcula o tempo decorrido e executa `clearInterval` no cleanup.

## Roteiro de verificação

Confira as duas tarefas iniciais. Adicione uma tarefa, marque-a e exclua outra. Observe o título da aba em cada etapa. Deixe a página aberta por alguns segundos e acompanhe o relógio.

## Reflexão

**O que acontece sem o array de dependências do `useEffect`? Como os dados circulam no lifting state up?**

Sem o segundo argumento, o efeito roda depois de cada renderização confirmada. O React executa a limpeza anterior antes da próxima execução e também quando o componente sai da tela. Com `[]`, o efeito acompanha a montagem. Em desenvolvimento, o Strict Mode pode repetir a configuração e a limpeza para detectar problemas. Com `[resumo]`, o título só precisa ser sincronizado quando o texto das pendências muda.

No lifting state up, o ancestral comum guarda a fonte de verdade. O formulário comunica a inclusão ao `App`, que atualiza o array e o entrega à lista por props. A lista sinaliza conclusão e exclusão por callbacks. Assim os componentes irmãos permanecem sincronizados.
