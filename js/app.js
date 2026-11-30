/* =============================================================
   APP.JS  -  Camada compartilhada
   - Constantes acadêmicas
   - Ícones SVG (sem emojis)
   - Acesso a dados com cache em memória (economia de banco)
   - Cálculo de indicadores no frontend
   - Toasts / alertas
   - Layout base (sidebar / header) injetado nas páginas
   ============================================================= */

/* ---------- Constantes (estimativas acadêmicas) ---------- */
const FOLHAS_POR_PROCESSO = 10;      // 1 processo digitalizado = 10 folhas evitadas
const CUSTO_POR_FOLHA = 0.10;        // R$ 0,10 por folha
const STATUS = {
  PAPEL: 'Em papel',
  DIGITALIZANDO: 'Em digitalização',
  DIGITALIZADO: 'Digitalizado',
};
const STATUS_LISTA = [STATUS.PAPEL, STATUS.DIGITALIZANDO, STATUS.DIGITALIZADO];
const CACHE_KEY = 'gs_processos_cache';

/* ---------- Ícones SVG (Lucide-style, sem emojis) ---------- */
const ICONS = {
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>',
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  impact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  files: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',
  paper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>',
  sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
  percent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
  sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5Z"/><path d="M14 2v6h6"/></svg>',
  printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  money: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 6v2m0 8v2"/></svg>',
  recycle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  mouse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="6"/><line x1="12" y1="7" x2="12" y2="11"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
};

function icon(name, cls) {
  return '<span class="icon' + (cls ? ' ' + cls : '') + '">' + (ICONS[name] || '') + '</span>';
}

/* ---------- Dados de demonstração (modo offline) ---------- */
const DADOS_DEMO = [
  { id: 1, nome: 'Controle de ponto eletrônico', setor: 'Recursos Humanos', status: 'Digitalizado', descricao: 'Acompanhamento dos registros de jornada e das ocorrências de ponto.', observacao: 'Rotina geral; não registrar dados individuais neste catálogo público.' },
  { id: 2, nome: 'Escalas de trabalho', setor: 'Recursos Humanos', status: 'Em digitalização', descricao: 'Organização e acompanhamento das escalas e jornadas de trabalho.', observacao: 'Exemplo de fluxo para consulta e atualização das escalas.' },
  { id: 3, nome: 'Processos admissionais', setor: 'Recursos Humanos', status: 'Em digitalização', descricao: 'Acompanhamento das etapas e documentos necessários para novas admissões.', observacao: 'Não anexar nem transcrever documentos pessoais de candidatos.' },
  { id: 4, nome: 'Documentação de colaboradores', setor: 'Recursos Humanos', status: 'Em papel', descricao: 'Organização e conferência dos documentos funcionais dos colaboradores.', observacao: 'Armazenar documentos reais somente em sistema privado e autorizado.' },
  { id: 5, nome: 'Contratos e assinaturas', setor: 'Recursos Humanos', status: 'Em digitalização', descricao: 'Controle de contratos e acompanhamento de documentos enviados para assinatura.', observacao: 'Usar apenas descrições genéricas neste catálogo.' },
  { id: 6, nome: 'Exames ocupacionais (ASO)', setor: 'Recursos Humanos', status: 'Digitalizado', descricao: 'Agendamento e acompanhamento dos exames ocupacionais e respectivos prazos.', observacao: 'Não inserir resultados, laudos ou informações médicas de pessoas.' },
  { id: 7, nome: 'Vale-transporte e benefícios', setor: 'Recursos Humanos', status: 'Em digitalização', descricao: 'Controle administrativo de solicitações e rotinas de benefícios.', observacao: 'Não registrar valores ou dados pessoais vinculados a colaboradores.' },
  { id: 8, nome: 'Comunicados e e-mails', setor: 'Administrativo', status: 'Digitalizado', descricao: 'Elaboração de comunicados internos e organização do envio de e-mails.', observacao: 'Exemplo de rotina administrativa sem conteúdo confidencial.' },
  { id: 9, nome: 'Férias, faltas e justificativas', setor: 'Recursos Humanos', status: 'Em papel', descricao: 'Acompanhamento de períodos de férias, ausências e justificativas.', observacao: 'Não incluir nomes, justificativas individuais ou dados de saúde.' },
  { id: 10, nome: 'Apoio administrativo e rotinas internas', setor: 'Administrativo', status: 'Digitalizado', descricao: 'Organização de documentos e apoio ao cumprimento das rotinas internas.', observacao: 'Acompanhamento geral dos processos administrativos.' },
];

/* ---------- Acesso a dados (com cache em memória) ---------- */

/* Lê o cache de processos guardado em memória de sessão. */
function lerCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

/* Grava o cache em memória de sessão. */
function gravarCache(dados) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(dados));
  } catch (e) { /* ignora */ }
}

/* Invalida o cache (chamado após qualquer gravação). */
function limparCache() {
  try { sessionStorage.removeItem(CACHE_KEY); } catch (e) { /* ignora */ }
}

/*
   Carrega os processos.
   - Se já existir cache em memória, usa o cache (SEM consultar o banco).
   - Caso contrário, consulta o Supabase UMA vez e guarda em cache.
   - Sem Supabase configurado -> usa dados de demonstração.
*/
async function carregarProcessos() {
  const cache = lerCache();
  if (cache) return cache;

  if (!supabaseClient) {
    // Modo demonstração
    const copia = DADOS_DEMO.map((p) => ({ ...p }));
    gravarCache(copia);
    return copia;
  }

  const { data, error } = await supabaseClient
    .from('processos')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  const dados = data || [];
  gravarCache(dados);
  return dados;
}

/* Insere um processo. Retorna o registro criado. */
async function inserirProcesso(processo) {
  if (!supabaseClient) {
    const cache = lerCache() || [];
    const novo = { ...processo, id: Date.now() };
    cache.push(novo);
    gravarCache(cache);
    return novo;
  }
  const { data, error } = await supabaseClient
    .from('processos')
    .insert(processo)
    .select()
    .single();
  if (error) throw error;
  limparCache();
  return data;
}

/* Atualiza um processo pelo id. */
async function atualizarProcesso(id, processo) {
  if (!supabaseClient) {
    const cache = lerCache() || [];
    const idx = cache.findIndex((p) => String(p.id) === String(id));
    if (idx >= 0) cache[idx] = { ...cache[idx], ...processo };
    gravarCache(cache);
    return cache[idx];
  }
  const { data, error } = await supabaseClient
    .from('processos')
    .update(processo)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  limparCache();
  return data;
}

/* Exclui um processo pelo id. */
async function excluirProcesso(id) {
  if (!supabaseClient) {
    const cache = (lerCache() || []).filter((p) => String(p.id) !== String(id));
    gravarCache(cache);
    return;
  }
  const { error } = await supabaseClient
    .from('processos')
    .delete()
    .eq('id', id);
  if (error) throw error;
  limparCache();
}

/* ---------- Cálculo de indicadores (no frontend) ---------- */
function calcularIndicadores(processos) {
  const total = processos.length;
  const digitalizados = processos.filter((p) => p.status === STATUS.DIGITALIZADO).length;
  const emPapel = processos.filter((p) => p.status === STATUS.PAPEL).length;
  const emDigitalizacao = processos.filter((p) => p.status === STATUS.DIGITALIZANDO).length;

  const percentual = total > 0 ? Math.round((digitalizados / total) * 100) : 0;
  const folhasEvitadas = digitalizados * FOLHAS_POR_PROCESSO;
  const impressoesEvitadas = folhasEvitadas; // estimativa: 1 folha = 1 impressão
  const economia = folhasEvitadas * CUSTO_POR_FOLHA;

  return {
    total,
    digitalizados,
    emPapel,
    emDigitalizacao,
    percentual,
    folhasEvitadas,
    impressoesEvitadas,
    economia,
    reducaoPapel: percentual, // redução estimada baseada no % digitalizado
  };
}

/* ---------- Utilidades ---------- */
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function formatarNumero(valor) {
  return valor.toLocaleString('pt-BR');
}
function escapeHtml(texto) {
  const div = document.createElement('div');
  div.textContent = texto == null ? '' : String(texto);
  return div.innerHTML;
}
function classeBadge(status) {
  if (status === STATUS.DIGITALIZADO) return 'badge--verde';
  if (status === STATUS.DIGITALIZANDO) return 'badge--azul';
  return 'badge--cinza';
}

/* ---------- Toasts ---------- */
function toast(mensagem, tipo) {
  let cont = document.getElementById('toast-container');
  if (!cont) {
    cont = document.createElement('div');
    cont.id = 'toast-container';
    cont.className = 'toast-container';
    document.body.appendChild(cont);
  }
  const el = document.createElement('div');
  el.className = 'toast toast--' + (tipo || 'sucesso');
  const ic = tipo === 'erro' ? 'info' : 'check';
  el.innerHTML = icon(ic) + '<span>' + escapeHtml(mensagem) + '</span>';
  cont.appendChild(el);
  requestAnimationFrame(() => el.classList.add('toast--show'));
  setTimeout(() => {
    el.classList.remove('toast--show');
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

/* ---------- Layout: sidebar + header ---------- */
function montarLayout(paginaAtiva, titulo, subtitulo, acaoHtml) {
  const links = [
    { id: 'dashboard', label: 'Dashboard', href: 'index.html', ic: 'dashboard' },
    { id: 'processos', label: 'Processos', href: 'processos.html', ic: 'list' },
    { id: 'impacto', label: 'Impacto Sustentável', href: 'impacto.html', ic: 'impact' },
    { id: 'ajuda', label: 'Dúvidas', href: 'ajuda.html', ic: 'help' },
  ];

  const nav = links.map((l) =>
    '<a href="' + l.href + '" class="nav-link' + (l.id === paginaAtiva ? ' nav-link--active' : '') + '">' +
    icon(l.ic) + '<span>' + l.label + '</span></a>'
  ).join('');

  const demoBanner = supabaseClient ? '' :
    '<div class="demo-banner">' + icon('info') +
    '<span>Modo demonstração — configure o Supabase em <code>js/supabase.js</code> para persistir os dados.</span></div>';

  const app = document.getElementById('app');
  app.innerHTML =
    '<div class="layout">' +
      '<aside class="sidebar" id="sidebar">' +
        '<div class="sidebar__brand">' +
          '<span class="brand-logo">' + icon('leaf') + '</span>' +
          '<div><strong>Gestão</strong><span>Sustentável</span></div>' +
        '</div>' +
        '<nav class="sidebar__nav">' + nav + '</nav>' +
        '<div class="sidebar__foot">' + icon('recycle') +
          '<span>Tecnologia a favor<br>da sustentabilidade</span></div>' +
      '</aside>' +
      '<div class="sidebar-overlay" id="sidebar-overlay"></div>' +
      '<div class="main">' +
        '<header class="header">' +
          '<button class="btn-icon header__menu" id="btn-menu" aria-label="Menu">' + icon('menu') + '</button>' +
          '<div class="header__titles">' +
            '<h1>' + escapeHtml(titulo) + '</h1>' +
            (subtitulo ? '<p>' + escapeHtml(subtitulo) + '</p>' : '') +
          '</div>' +
          '<div class="header__tools">' +
            (acaoHtml || '') +
            '<a href="ajuda.html" class="btn-icon header__ajuda' + (paginaAtiva === 'ajuda' ? ' btn-icon--ativo' : '') + '" title="Dúvidas e ajuda" aria-label="Dúvidas">' + icon('help') + '</a>' +
          '</div>' +
        '</header>' +
        demoBanner +
        '<main class="content" id="content"></main>' +
        '<footer class="footer">' +
          '<p>Projeto acadêmico — Tecnologia e Desenvolvimento Sustentável</p>' +
          '<p class="footer__note">Indicadores estimados exclusivamente para fins acadêmicos.</p>' +
        '</footer>' +
      '</div>' +
    '</div>';

  // Menu mobile
  const btn = document.getElementById('btn-menu');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const fechar = () => {
    sidebar.classList.remove('sidebar--open');
    overlay.classList.remove('sidebar-overlay--show');
    document.body.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
  };
  btn.setAttribute('aria-controls', 'sidebar');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const abrir = !sidebar.classList.contains('sidebar--open');
    sidebar.classList.toggle('sidebar--open', abrir);
    overlay.classList.toggle('sidebar-overlay--show', abrir);
    document.body.classList.toggle('menu-open', abrir);
    btn.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  });
  overlay.addEventListener('click', fechar);
  sidebar.querySelectorAll('.nav-link').forEach((link) => link.addEventListener('click', fechar));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') fechar();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) fechar();
  });
}

/* Bloco de estado: loading / vazio / erro */
function blocoEstado(tipo, mensagem) {
  if (tipo === 'loading') {
    return '<div class="estado"><span class="spinner"></span><p>' + escapeHtml(mensagem) + '</p></div>';
  }
  const ic = tipo === 'erro' ? 'info' : 'empty';
  return '<div class="estado estado--' + tipo + '">' + icon(ic) + '<p>' + escapeHtml(mensagem) + '</p></div>';
}
