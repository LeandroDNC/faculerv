/* =============================================================
   DASHBOARD.JS  -  Página inicial (indicadores)
   ============================================================= */

document.addEventListener('DOMContentLoaded', iniciarDashboard);

async function iniciarDashboard() {
  montarLayout('dashboard', 'Dashboard', 'Visão geral da digitalização de processos');
  const content = document.getElementById('content');
  content.innerHTML = blocoEstado('loading', 'Carregando processos...');

  try {
    const processos = await carregarProcessos();
    const ind = calcularIndicadores(processos);
    renderDashboard(content, ind);
  } catch (e) {
    console.error(e);
    content.innerHTML = blocoEstado('erro', 'Não foi possível realizar a operação. Verifique a configuração do Supabase.');
  }
}

function cardIndicador(cor, ic, valor, rotulo) {
  return '<div class="card card--stat card--' + cor + '">' +
    '<span class="card__icon">' + icon(ic) + '</span>' +
    '<div class="card__body">' +
      '<span class="card__value">' + valor + '</span>' +
      '<span class="card__label">' + rotulo + '</span>' +
    '</div></div>';
}

function barra(rotulo, valor, total, cor) {
  const pct = total > 0 ? Math.round((valor / total) * 100) : 0;
  return '<div class="barra">' +
    '<div class="barra__topo"><span>' + rotulo + '</span><strong>' + valor + '</strong></div>' +
    '<div class="barra__trilho"><div class="barra__preenche barra__preenche--' + cor + '" style="width:' + pct + '%"></div></div>' +
    '</div>';
}

function renderDashboard(content, ind) {
  const cards =
    '<section class="grid grid--4">' +
      cardIndicador('cinza', 'files', formatarNumero(ind.total), 'Processos cadastrados') +
      cardIndicador('verde', 'check', formatarNumero(ind.digitalizados), 'Processos digitalizados') +
      cardIndicador('laranja', 'paper', formatarNumero(ind.emPapel), 'Processos em papel') +
      cardIndicador('azul', 'sync', formatarNumero(ind.emDigitalizacao), 'Em digitalização') +
    '</section>';

  const indice =
    '<section class="grid grid--2">' +
      '<div class="card card--destaque">' +
        '<div class="card__head">' + icon('percent') + '<h3>Índice de digitalização</h3></div>' +
        '<div class="gauge">' +
          '<div class="gauge__num">' + ind.percentual + '%</div>' +
          '<div class="barra__trilho barra__trilho--lg"><div class="barra__preenche barra__preenche--verde" style="width:' + ind.percentual + '%"></div></div>' +
          '<p class="card__hint">Processos digitalizados ÷ total de processos × 100</p>' +
        '</div>' +
      '</div>' +
      '<div class="card card--destaque">' +
        '<div class="card__head">' + icon('recycle') + '<h3>Redução estimada do uso de papel</h3></div>' +
        '<div class="gauge">' +
          '<div class="gauge__num gauge__num--verde">' + ind.reducaoPapel + '%</div>' +
          '<div class="barra__trilho barra__trilho--lg"><div class="barra__preenche barra__preenche--verde" style="width:' + ind.reducaoPapel + '%"></div></div>' +
          '<p class="card__hint">Baseado no percentual de processos digitalizados.</p>' +
        '</div>' +
      '</div>' +
    '</section>';

  const evolucao =
    '<section class="card">' +
      '<div class="card__head">' + icon('impact') + '<h3>Situação dos processos</h3></div>' +
      '<div class="barras">' +
        barra('Em papel', ind.emPapel, ind.total, 'laranja') +
        barra('Em digitalização', ind.emDigitalizacao, ind.total, 'azul') +
        barra('Digitalizados', ind.digitalizados, ind.total, 'verde') +
      '</div>' +
    '</section>';

  const impacto =
    '<section>' +
      '<div class="secao-titulo">' + icon('leaf') + '<h2>Impacto Sustentável</h2></div>' +
      '<div class="grid grid--3">' +
        cardIndicador('verde', 'sheet', formatarNumero(ind.folhasEvitadas), 'Folhas evitadas (estimativa)') +
        cardIndicador('azul', 'printer', formatarNumero(ind.impressoesEvitadas), 'Impressões evitadas (estimativa)') +
        cardIndicador('verde', 'money', formatarMoeda(ind.economia), 'Economia estimada') +
      '</div>' +
      '<p class="aviso-academico">' + icon('info') + 'Estimativa utilizada exclusivamente para fins acadêmicos ' +
        '(1 processo digitalizado = ' + FOLHAS_POR_PROCESSO + ' folhas; cada folha = ' +
        formatarMoeda(CUSTO_POR_FOLHA) + ').</p>' +
    '</section>';

  content.innerHTML = cards + indice + evolucao + impacto;
}
