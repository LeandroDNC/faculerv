/* =============================================================
   PROCESSOS.JS  -  CRUD + filtros/busca no frontend
   Os dados são carregados UMA vez e mantidos em memória.
   Filtros e busca NÃO consultam o banco novamente.
   ============================================================= */

let listaProcessos = [];      // dados em memória
let filtroStatus = 'Todos';
let termoBusca = '';

document.addEventListener('DOMContentLoaded', iniciarProcessos);

async function iniciarProcessos() {
  const acao = '<button class="btn btn--primary" id="btn-novo">' + icon('plus') + '<span>Novo processo</span></button>';
  montarLayout('processos', 'Processos', 'Cadastre e acompanhe a digitalização', acao);

  const content = document.getElementById('content');
  content.innerHTML = blocoEstado('loading', 'Carregando processos...');

  document.getElementById('btn-novo').addEventListener('click', () => abrirFormulario());

  try {
    listaProcessos = await carregarProcessos();
    renderTela(content);
  } catch (e) {
    console.error(e);
    content.innerHTML = blocoEstado('erro', 'Não foi possível realizar a operação. Verifique a configuração do Supabase.');
  }
}

/* Aplica filtro de status + busca por nome (tudo no frontend). */
function aplicarFiltros() {
  return listaProcessos.filter((p) => {
    const okStatus = filtroStatus === 'Todos' || p.status === filtroStatus;
    const okBusca = !termoBusca ||
      (p.nome || '').toLowerCase().includes(termoBusca) ||
      (p.setor || '').toLowerCase().includes(termoBusca);
    return okStatus && okBusca;
  });
}

function renderTela(content) {
  const chips = ['Todos'].concat(STATUS_LISTA).map((s) => {
    const cont = s === 'Todos' ? listaProcessos.length
      : listaProcessos.filter((p) => p.status === s).length;
    return '<button class="chip' + (filtroStatus === s ? ' chip--active' : '') + '" data-filtro="' + escapeHtml(s) + '">' +
      escapeHtml(s) + '<span class="chip__count">' + cont + '</span></button>';
  }).join('');

  content.innerHTML =
    '<section class="toolbar">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="busca">' + icon('search') +
        '<input type="text" id="input-busca" placeholder="Buscar por nome ou setor..." value="' + escapeHtml(termoBusca) + '">' +
      '</div>' +
    '</section>' +
    '<section id="tabela-wrap"></section>';

  content.querySelectorAll('[data-filtro]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtroStatus = btn.getAttribute('data-filtro');
      renderTela(content);
    });
  });

  const busca = document.getElementById('input-busca');
  busca.addEventListener('input', (e) => {
    termoBusca = e.target.value.toLowerCase().trim();
    renderTabela();
  });
  // mantém o foco/cursor ao refiltrar
  busca.focus();
  busca.setSelectionRange(busca.value.length, busca.value.length);

  renderTabela();
}

function renderTabela() {
  const wrap = document.getElementById('tabela-wrap');
  const dados = aplicarFiltros();

  if (dados.length === 0) {
    wrap.innerHTML = blocoEstado('vazio', 'Nenhum processo encontrado.');
    return;
  }

  const linhas = dados.map((p) =>
    '<tr>' +
      '<td data-rotulo="Processo"><strong>' + escapeHtml(p.nome) + '</strong></td>' +
      '<td data-rotulo="Setor">' + escapeHtml(p.setor) + '</td>' +
      '<td data-rotulo="Status"><span class="badge ' + classeBadge(p.status) + '">' + escapeHtml(p.status) + '</span></td>' +
      '<td data-rotulo="Descrição" class="td-desc">' + escapeHtml(p.descricao || '—') + '</td>' +
      '<td data-rotulo="Ações" class="td-acoes">' +
        '<button class="btn-icon btn-icon--edit" data-editar="' + p.id + '" title="Editar">' + icon('edit') + '</button>' +
        '<button class="btn-icon btn-icon--del" data-excluir="' + p.id + '" title="Excluir">' + icon('trash') + '</button>' +
      '</td>' +
    '</tr>'
  ).join('');

  wrap.innerHTML =
    '<div class="tabela-scroll"><table class="tabela">' +
      '<thead><tr><th>Processo</th><th>Setor</th><th>Status</th><th>Descrição</th><th>Ações</th></tr></thead>' +
      '<tbody>' + linhas + '</tbody>' +
    '</table></div>';

  wrap.querySelectorAll('[data-editar]').forEach((b) =>
    b.addEventListener('click', () => {
      const p = listaProcessos.find((x) => String(x.id) === b.getAttribute('data-editar'));
      abrirFormulario(p);
    }));
  wrap.querySelectorAll('[data-excluir]').forEach((b) =>
    b.addEventListener('click', () => confirmarExclusao(b.getAttribute('data-excluir'))));
}

/* ---------- Formulário (modal) ---------- */
function abrirFormulario(processo) {
  const editando = !!processo;
  const p = processo || { nome: '', setor: '', status: STATUS.PAPEL, descricao: '', observacao: '' };

  const opcoes = STATUS_LISTA.map((s) =>
    '<option value="' + escapeHtml(s) + '"' + (p.status === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>'
  ).join('');

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML =
    '<div class="modal__box">' +
      '<div class="modal__head">' +
        '<h3>' + (editando ? 'Editar processo' : 'Novo processo') + '</h3>' +
        '<button class="btn-icon" id="modal-fechar" aria-label="Fechar">' + icon('close') + '</button>' +
      '</div>' +
      '<form id="form-processo" class="form">' +
        '<label class="campo"><span>Nome do processo *</span>' +
          '<input type="text" name="nome" required maxlength="120" value="' + escapeHtml(p.nome) + '"></label>' +
        '<div class="form__linha">' +
          '<label class="campo"><span>Setor *</span>' +
            '<input type="text" name="setor" required maxlength="80" value="' + escapeHtml(p.setor) + '"></label>' +
          '<label class="campo"><span>Status *</span>' +
            '<select name="status">' + opcoes + '</select></label>' +
        '</div>' +
        '<label class="campo"><span>Descrição</span>' +
          '<textarea name="descricao" rows="3" maxlength="500">' + escapeHtml(p.descricao || '') + '</textarea></label>' +
        '<label class="campo"><span>Observação</span>' +
          '<textarea name="observacao" rows="2" maxlength="500">' + escapeHtml(p.observacao || '') + '</textarea></label>' +
        '<div class="form__acoes">' +
          '<button type="button" class="btn btn--ghost" id="btn-cancelar">Cancelar</button>' +
          '<button type="submit" class="btn btn--primary" id="btn-salvar">' + icon('save') + '<span>Salvar</span></button>' +
        '</div>' +
      '</form>' +
    '</div>';

  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('modal--show'));

  const fechar = () => { modal.classList.remove('modal--show'); setTimeout(() => modal.remove(), 200); };
  modal.querySelector('#modal-fechar').addEventListener('click', fechar);
  modal.querySelector('#btn-cancelar').addEventListener('click', fechar);
  modal.addEventListener('click', (e) => { if (e.target === modal) fechar(); });

  modal.querySelector('#form-processo').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const dados = {
      nome: (fd.get('nome') || '').trim(),
      setor: (fd.get('setor') || '').trim(),
      status: fd.get('status'),
      descricao: (fd.get('descricao') || '').trim(),
      observacao: (fd.get('observacao') || '').trim(),
    };
    if (!dados.nome || !dados.setor) return;

    const btn = modal.querySelector('#btn-salvar');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner spinner--sm"></span><span>Salvando...</span>';

    try {
      if (editando) {
        const atualizado = await atualizarProcesso(p.id, dados);
        const idx = listaProcessos.findIndex((x) => String(x.id) === String(p.id));
        if (idx >= 0) listaProcessos[idx] = atualizado || { ...p, ...dados };
        toast('Processo atualizado com sucesso.');
      } else {
        const novo = await inserirProcesso(dados);
        listaProcessos.push(novo || { ...dados, id: Date.now() });
        toast('Processo cadastrado com sucesso.');
      }
      fechar();
      renderTela(document.getElementById('content'));
    } catch (err) {
      console.error(err);
      toast('Não foi possível realizar a operação.', 'erro');
      btn.disabled = false;
      btn.innerHTML = icon('save') + '<span>Salvar</span>';
    }
  });
}

/* ---------- Exclusão (confirmação) ---------- */
function confirmarExclusao(id) {
  const p = listaProcessos.find((x) => String(x.id) === String(id));
  if (!p) return;

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML =
    '<div class="modal__box modal__box--sm">' +
      '<div class="modal__head"><h3>Excluir processo</h3></div>' +
      '<p class="modal__texto">Deseja realmente excluir <strong>' + escapeHtml(p.nome) + '</strong>? Esta ação não pode ser desfeita.</p>' +
      '<div class="form__acoes">' +
        '<button class="btn btn--ghost" id="del-cancelar">Cancelar</button>' +
        '<button class="btn btn--danger" id="del-confirmar">' + icon('trash') + '<span>Excluir</span></button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('modal--show'));
  const fechar = () => { modal.classList.remove('modal--show'); setTimeout(() => modal.remove(), 200); };
  modal.querySelector('#del-cancelar').addEventListener('click', fechar);
  modal.addEventListener('click', (e) => { if (e.target === modal) fechar(); });

  modal.querySelector('#del-confirmar').addEventListener('click', async () => {
    const btn = modal.querySelector('#del-confirmar');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner spinner--sm"></span><span>Excluindo...</span>';
    try {
      await excluirProcesso(id);
      listaProcessos = listaProcessos.filter((x) => String(x.id) !== String(id));
      toast('Processo excluído com sucesso.');
      fechar();
      renderTela(document.getElementById('content'));
    } catch (err) {
      console.error(err);
      toast('Não foi possível realizar a operação.', 'erro');
      btn.disabled = false;
      btn.innerHTML = icon('trash') + '<span>Excluir</span>';
    }
  });
}
