/* =============================================================
   AJUDA.JS  -  Tela de Dúvidas
   Conteúdo estático (passo a passo + explicação dos menus).
   NÃO consulta o banco — é apenas orientação ao usuário.
   ============================================================= */

document.addEventListener('DOMContentLoaded', iniciarAjuda);

function iniciarAjuda() {
  montarLayout('ajuda', 'Dúvidas', 'Guia de uso — passo a passo e explicação dos menus');
  document.getElementById('content').innerHTML = conteudoAjuda();
}

/* Card explicando um menu. */
function guiaMenu(ic, titulo, texto) {
  return '<div class="guia-item">' +
    '<span class="guia-item__icon">' + icon(ic) + '</span>' +
    '<div><strong>' + titulo + '</strong><p>' + texto + '</p></div>' +
  '</div>';
}

/* Bloco de passos numerados. */
function passos(titulo, ic, lista) {
  const itens = lista.map((t) => '<li class="passo">' + t + '</li>').join('');
  return '<section class="card">' +
    '<div class="card__head">' + icon(ic) + '<h3>' + titulo + '</h3></div>' +
    '<ol class="passos">' + itens + '</ol>' +
  '</section>';
}

function conteudoAjuda() {
  /* ---- Introdução ---- */
  const intro =
    '<section class="card card--intro">' +
      '<div class="card__head">' + icon('help') + '<h3>Bem-vindo(a) ao guia de uso</h3></div>' +
      '<p class="ajuda-texto">Esta plataforma ajuda a cadastrar os processos da empresa que ainda usam papel e ' +
      'acompanhar quais já foram digitalizados. Abaixo você encontra o que faz cada menu e o passo a passo ' +
      'de cada ação. É simples: cadastre os processos, atualize o status conforme forem digitalizados e ' +
      'acompanhe os indicadores de impacto.</p>' +
    '</section>';

  /* ---- O que é cada menu ---- */
  const menus =
    '<section>' +
      '<div class="secao-titulo">' + icon('dashboard') + '<h2>O que é cada menu</h2></div>' +
      '<div class="guia-lista">' +
        guiaMenu('dashboard', 'Dashboard', 'Página inicial. Mostra o resumo geral: total de processos cadastrados, quantos já foram digitalizados, quantos ainda estão em papel e o índice de digitalização (%).') +
        guiaMenu('list', 'Processos', 'Onde você cadastra, edita e exclui os processos. Também possui filtros por status e busca por nome ou setor.') +
        guiaMenu('impact', 'Impacto Sustentável', 'Mostra as estimativas de impacto da digitalização: folhas evitadas, impressões evitadas e economia financeira, com o cálculo detalhado.') +
        guiaMenu('help', 'Dúvidas', 'Esta tela. Traz o passo a passo de como usar o sistema. Você chega aqui pelo menu lateral ou pelo ícone de interrogação no topo da tela.') +
      '</div>' +
    '</section>';

  /* ---- Passo a passo ---- */
  const cadastrar = passos('Como cadastrar um novo processo', 'plus', [
    'No menu lateral, clique em <strong>Processos</strong>.',
    'Clique no botão verde <strong>+ Novo processo</strong>, no canto superior direito.',
    'Preencha o <strong>Nome do processo</strong> e o <strong>Setor</strong> (campos obrigatórios).',
    'Escolha o <strong>Status</strong>: <em>Em papel</em>, <em>Em digitalização</em> ou <em>Digitalizado</em>.',
    'Se quiser, preencha a <strong>Descrição</strong> e a <strong>Observação</strong>.',
    'Clique em <strong>Salvar</strong>. Uma mensagem confirma: “Processo cadastrado com sucesso.”',
  ]);

  const editar = passos('Como editar um processo', 'edit', [
    'Abra o menu <strong>Processos</strong>.',
    'Na linha do processo desejado, clique no ícone de <strong>lápis (Editar)</strong>, na coluna Ações.',
    'Altere os campos que precisar — por exemplo, mude o status de <em>Em papel</em> para <em>Digitalizado</em>.',
    'Clique em <strong>Salvar</strong> para confirmar as alterações.',
  ]);

  const excluir = passos('Como excluir um processo', 'trash', [
    'No menu <strong>Processos</strong>, localize o processo na tabela.',
    'Clique no ícone de <strong>lixeira (Excluir)</strong>, na coluna Ações.',
    'Confirme na janela clicando em <strong>Excluir</strong>. A ação não pode ser desfeita.',
    'Uma mensagem confirma: “Processo excluído com sucesso.”',
  ]);

  const filtrar = passos('Como filtrar e buscar processos', 'filter', [
    'Na tela <strong>Processos</strong>, use os botões no topo — <em>Todos</em>, <em>Em papel</em>, <em>Em digitalização</em>, <em>Digitalizado</em> — para filtrar por status.',
    'O número ao lado de cada filtro mostra quantos processos existem naquele status.',
    'Use o campo <strong>Buscar</strong> para procurar por nome ou setor. O resultado é filtrado enquanto você digita.',
    'Os filtros e a busca funcionam instantaneamente, sem recarregar a página.',
  ]);

  const indicadores = passos('Como interpretar os indicadores', 'percent', [
    'O <strong>Índice de digitalização</strong> é calculado assim: processos digitalizados ÷ total × 100.',
    'As <strong>folhas evitadas</strong> usam a estimativa de 10 folhas por processo digitalizado.',
    'A <strong>economia estimada</strong> considera R$ 0,10 por folha evitada.',
    'Quanto mais processos você marcar como <em>Digitalizado</em>, maiores ficam os indicadores de impacto.',
    'Todos os valores são estimativas para fins acadêmicos, e isso está indicado na própria interface.',
  ]);

  /* ---- Dica final ---- */
  const dica =
    '<section class="card card--dica">' + icon('mouse') +
      '<p><strong>Dica para a demonstração:</strong> comece cadastrando um processo em papel, depois edite e ' +
      'mude o status para <em>Digitalizado</em>. Volte ao Dashboard e ao Impacto Sustentável para mostrar ' +
      'como os indicadores aumentam — isso demonstra a relação entre tecnologia, digitalização e sustentabilidade.</p>' +
    '</section>';

  return intro + menus + cadastrar + editar + excluir + filtrar + indicadores + dica;
}
