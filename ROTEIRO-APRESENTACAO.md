# Roteiro de Apresentação — Gestão Sustentável

**Projeto de Extensão — Tecnologia e Desenvolvimento Sustentável**
Duração sugerida: 7 a 10 minutos.

---

## 0. Antes de começar (preparação)

- Abra o projeto no Supabase e confirme que o `database.sql` já foi executado (a tabela `processos` com 10 registros).
- Abra o arquivo `index.html` no navegador, já na tela do **Dashboard**.
- Deixe o **README.md** aberto em outra aba, caso perguntem sobre execução.
- Tenha em mente a frase-chave do projeto:

> **Tecnologia → Digitalização → Redução do uso de papel → Menos desperdício → Sustentabilidade.**

---

## 1. Abertura (30 a 45 segundos)

> "Boa tarde. Nosso projeto de extensão tem como tema **Tecnologia e Desenvolvimento
> Sustentável**. Desenvolvemos uma plataforma web chamada **Gestão Sustentável**,
> aplicada como exemplo em uma empresa prestadora de serviços. O objetivo é
> demonstrar, na prática, como uma ferramenta tecnológica simples pode contribuir
> para a **redução do uso de papel** por meio da **digitalização de processos**."

Pontos a mencionar:
- É uma aplicação **funcional**, não apenas um layout.
- Foi feita com **HTML, CSS, JavaScript puro e Supabase (PostgreSQL)** — sem frameworks pesados.

---

## 2. O problema (30 segundos)

> "Empresas prestadoras de serviço geram muitos documentos em papel: ordens de
> serviço, checklists, relatórios, solicitações internas. Esse papel gera custo,
> desperdício e impacto ambiental. A pergunta que guiou o projeto foi: **como a
> tecnologia pode ajudar a medir e reduzir esse desperdício?**"

---

## 3. Demonstração — Dashboard (1 a 2 minutos)

Mostre a tela inicial e explique os cards, um a um:

- **Processos cadastrados** — total de processos monitorados.
- **Processos digitalizados** — os que já não usam papel.
- **Processos em papel** e **Em digitalização** — o que ainda falta converter.
- **Índice de digitalização (%)** — calculado automaticamente:
  digitalizados ÷ total × 100.
- **Redução estimada do uso de papel (%)** — baseada no percentual digitalizado.
- **Situação dos processos** — as barras coloridas mostram visualmente a distribuição.

> "Repare que tudo é calculado **automaticamente** a partir dos dados. Nenhum número
> foi digitado à mão."

---

## 4. Demonstração — Processos + CRUD ao vivo (2 a 3 minutos)

Este é o momento mais importante. Vá ao menu **Processos**.

1. Mostre a **tabela** com os processos e os **filtros** (Todos / Em papel / Em
   digitalização / Digitalizado) e a **busca por nome**.
2. Clique em **+ Novo processo** e cadastre um exemplo ao vivo:
   - Nome: *Solicitação de férias*
   - Setor: *Administrativo*
   - Status: *Em papel*
   - Descrição: *Pedido de férias preenchido em formulário impresso.*
   - Clique em **Salvar** → aparece a mensagem "Processo cadastrado com sucesso."
3. **Edite** esse processo (ícone de lápis) e mude o status para **Digitalizado**.
4. Volte ao **Dashboard**: mostre que os indicadores **aumentaram** sozinhos.

> "Acabamos de simular exatamente o que a empresa faria: registrar um processo em
> papel e, ao digitalizá-lo, ver o impacto positivo aparecer nos indicadores."

*(Opcional: exclua o processo de teste para deixar a base limpa.)*

---

## 5. Demonstração — Impacto Sustentável (1 a 2 minutos)

Vá ao menu **Impacto Sustentável**.

- Mostre o **fluxo visual**: Tecnologia › Digitalização › Menos papel › Menos
  desperdício › Sustentabilidade.
- Explique as estimativas:
  - **10 folhas por processo digitalizado**.
  - **R$ 0,10 por folha** → economia estimada.
  - **Impressões evitadas** e **percentual de digitalização**.
- Aponte o quadro **"Como as estimativas são calculadas"**, que mostra as contas.

> "Deixamos claro na tela que esses são **valores estimados para fins acadêmicos**.
> O importante é a **ideia**: quanto mais digitalizamos, menos papel usamos e menos
> desperdiçamos."

---

## 6. Demonstração — Tela de Dúvidas (30 segundos)

Clique no **ícone de interrogação** no topo (ou em **Dúvidas** no menu).

> "Pensando no usuário real da empresa, criamos uma tela de **Dúvidas** com o passo
> a passo de cada ação e a explicação de cada menu. Assim, qualquer pessoa consegue
> usar o sistema sem treinamento."

---

## 7. Aspectos técnicos (1 minuto — se houver perguntas)

- **Banco de dados:** Supabase (PostgreSQL), uma única tabela `processos`.
- **Segurança:** usamos apenas a **chave pública (anon)**; a chave secreta
  (`service_role`) nunca aparece no código.
- **Eficiência:** cada página consulta o banco **uma única vez** e mantém os dados
  em memória. Filtros, buscas e cálculos são feitos no navegador — **sem consultas
  desnecessárias, sem polling, sem realtime**.
- **Responsivo:** funciona em computador, tablet e celular; no celular a tabela vira
  cards e o menu recolhe.
- **Sem frameworks:** só HTML, CSS e JavaScript — fácil de entender e manter.

---

## 8. Encerramento (30 segundos)

> "Com uma ferramenta simples, mostramos como a **tecnologia** vira aliada da
> **sustentabilidade**: digitalizando processos, a empresa reduz papel, corta
> desperdícios e ainda economiza. Esse é o elo entre **tecnologia e desenvolvimento
> sustentável** que o projeto se propôs a demonstrar. Obrigado(a)."

---

## Possíveis perguntas da banca (e respostas curtas)

| Pergunta | Resposta |
|---|---|
| Por que não usaram React/Angular? | O foco é uma aplicação simples, didática e de fácil manutenção; JavaScript puro atende ao objetivo acadêmico. |
| Os números de economia são reais? | São **estimativas didáticas** (10 folhas/processo, R$ 0,10/folha), indicadas como tal na interface. |
| Tem login? | Não. É de uso único para demonstração; por isso não há autenticação, o que também simplifica a apresentação. |
| Os dados ficam salvos? | Sim, no banco PostgreSQL do Supabase. O que é cadastrado permanece. |
| E se a internet cair? | O sistema tem um **modo demonstração** com dados de exemplo, permitindo apresentar mesmo sem conexão. |
| É seguro expor a chave? | A chave `anon` é **pública por natureza**, feita para o frontend. A chave secreta nunca é usada. |

---

*Projeto acadêmico — Tecnologia e Desenvolvimento Sustentável.*
*Indicadores estimados exclusivamente para fins acadêmicos.*
