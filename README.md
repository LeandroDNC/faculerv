# Gestão Sustentável

> Projeto acadêmico — **Tecnologia e Desenvolvimento Sustentável**

Plataforma web simples que demonstra como uma ferramenta tecnológica pode
contribuir para a **redução do uso de papel** por meio da **digitalização de
processos** de uma empresa prestadora de serviços.

```
Tecnologia → Digitalização → Redução do uso de papel → Menos desperdício → Sustentabilidade
```

---

## Tema
Tecnologia e Desenvolvimento Sustentável.

## Objetivo
Demonstrar como a tecnologia pode contribuir para a digitalização de processos
e a redução do uso de papel, apresentando indicadores de impacto (folhas
evitadas, impressões evitadas, economia estimada e percentual de digitalização).

> Todos os indicadores são **estimativas para fins acadêmicos**.

---

## Tecnologias
- **HTML5**
- **CSS3** (sem frameworks; layout e responsividade em CSS puro)
- **JavaScript** puro (sem React, Vue, Angular, Next, Vite)
- **Supabase** (banco **PostgreSQL** hospedado)

A única biblioteca externa é o **cliente oficial do Supabase**, carregado via CDN
apenas para conectar ao banco.

---

## Estrutura do projeto
```
gestao-sustentavel/
├── index.html               Dashboard (indicadores principais)
├── processos.html           Cadastro/edição/exclusão de processos
├── impacto.html             Impacto Sustentável
├── ajuda.html               Dúvidas (guia de uso passo a passo)
├── css/
│   └── style.css            Design system completo e responsivo
├── js/
│   ├── supabase.js          Configuração (URL + chave pública)
│   ├── app.js               Dados em memória, cálculos, ícones, toasts, layout
│   ├── dashboard.js         Página do dashboard
│   ├── processos.js         CRUD + filtros e busca no frontend
│   ├── impacto.js           Página de impacto sustentável
│   └── ajuda.js             Página de dúvidas (conteúdo estático)
├── database.sql             Criação da tabela + dados fictícios
├── ROTEIRO-APRESENTACAO.md  Roteiro para apresentar na banca
└── README.md
```

---

## Como executar

### 1. Criar o projeto no Supabase
Acesse [supabase.com](https://supabase.com), crie uma conta e um novo projeto.

### 2. Abrir o SQL Editor
No painel do projeto, vá em **SQL Editor**.

### 3. Executar o `database.sql`
Cole todo o conteúdo do arquivo [`database.sql`](database.sql) e clique em **Run**.
Isso cria a tabela `processos`, se necessário, e inclui exemplos genéricos de
rotinas de RH e administrativas sem duplicar esses exemplos em execuções futuras.
Registros existentes são preservados.

### 4. Configurar a URL do Supabase
No painel: **Project Settings → Data API → Project URL**.

### 5. Configurar a chave pública
No painel: **Project Settings → API Keys → `anon` `public`**.

Abra o arquivo [`js/supabase.js`](js/supabase.js) e preencha:

```js
const SUPABASE_URL = 'https://SEU-PROJETO.supabase.co';
const SUPABASE_ANON_KEY = 'SUA_CHAVE_ANON_PUBLICA';
```

> **Atenção:** use **somente** a chave `anon` / `public`.
> **NUNCA** utilize a `service_role key` — ela é secreta e não deve ficar no frontend.

> **Privacidade:** este projeto não tem login e a política do Supabase permite
> acesso público ao catálogo. Use apenas descrições gerais de processos. Não
> cadastre nomes, documentos admissionais, dados individuais de ponto, ASO,
> justificativas ou qualquer informação identificável de colaboradores. Para
> uso real de RH, implemente autenticação e políticas de acesso restrito antes
> de armazenar dados pessoais.

### 6. Abrir o `index.html`
Abra o arquivo `index.html` no navegador (duplo clique já funciona).

> **Dica:** enquanto os valores em `js/supabase.js` estiverem com o texto de
> exemplo, a aplicação roda em **Modo Demonstração** com dados fictícios em
> memória — ideal para testar a interface antes de conectar o banco.

---

## Funcionalidades
- **Dashboard** com cards: cadastrados, digitalizados, em papel, em digitalização.
- **Índice de digitalização** e **redução estimada do uso de papel** (%).
- **Situação dos processos** em barras (CSS puro, sem biblioteca de gráficos).
- **Impacto Sustentável**: folhas evitadas, impressões evitadas, economia estimada.
- **Processos**: tabela com **novo / editar / excluir**, **filtros** por status e
  **busca** por nome — tudo processado no frontend.
- **Dúvidas**: tela de ajuda (ícone de interrogação no topo ou menu lateral) com o
  passo a passo de cada ação e a explicação de cada menu.
- **Responsivo**: no celular a tabela se transforma em cards e a sidebar recolhe.

---

## Estimativas acadêmicas utilizadas
| Estimativa | Valor |
|---|---|
| Folhas evitadas por processo digitalizado | 10 folhas |
| Custo por folha | R$ 0,10 |
| Impressões evitadas | 1 folha = 1 impressão |
| Redução estimada de papel | igual ao % de processos digitalizados |

> Valores didáticos, definidos exclusivamente para fins de demonstração acadêmica.

---

## Arquitetura e economia de banco
- Cada página consulta o Supabase **uma única vez** ao abrir.
- Os dados ficam **em memória** (cache de sessão), reaproveitados na navegação.
- Filtros, buscas e cálculos são feitos **no JavaScript**, sem novas consultas.
- Gravações no banco ocorrem **somente** em ações do usuário (salvar/excluir).
- **Sem** polling, `setInterval`, realtime, notificações, login ou uploads.
```

Projeto acadêmico — Tecnologia e Desenvolvimento Sustentável
Indicadores estimados exclusivamente para fins acadêmicos.
```
