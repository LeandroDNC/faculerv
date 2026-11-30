/* =============================================================
   IMPACTO.JS  -  Página "Impacto Sustentável"
   ============================================================= */

document.addEventListener('DOMContentLoaded', iniciarImpacto);

async function iniciarImpacto() {
  montarLayout('impacto', 'Impacto Sustentável', 'Estimativas de redução do uso de papel');
  const content = document.getElementById('content');
  content.innerHTML = blocoEstado('loading', 'Carregando processos...');

  try {
    const processos = await carregarProcessos();
    const ind = calcularIndicadores(processos);
    renderImpacto(content, ind);
  } catch (e) {
    console.error(e);
    content.innerHTML = blocoEstado('erro', 'Não foi possível realizar a operação. Verifique a configuração do Supabase.');
  }
}

function cardImpacto(cor, ic, valor, rotulo, hint) {
  return '<div class="card card--stat card--' + cor + '">' +
    '<span class="card__icon">' + icon(ic) + '</span>' +
    '<div class="card__body">' +
      '<span class="card__value">' + valor + '</span>' +
      '<span class="card__label">' + rotulo + '</span>' +
      (hint ? '<span class="card__sub">' + hint + '</span>' : '') +
    '</div></div>';
}

function renderImpacto(content, ind) {
  const fluxo =
    '<section class="card card--fluxo">' +
      '<div class="fluxo">' +
        '<span class="fluxo__item">' + icon('dashboard') + 'Tecnologia</span>' +
        '<span class="fluxo__seta">›</span>' +
        '<span class="fluxo__item">' + icon('sync') + 'Digitalização</span>' +
        '<span class="fluxo__seta">›</span>' +
        '<span class="fluxo__item">' + icon('sheet') + 'Menos papel</span>' +
        '<span class="fluxo__seta">›</span>' +
        '<span class="fluxo__item">' + icon('recycle') + 'Menos desperdício</span>' +
        '<span class="fluxo__seta">›</span>' +
        '<span class="fluxo__item fluxo__item--fim">' + icon('leaf') + 'Sustentabilidade</span>' +
      '</div>' +
    '</section>';

  const cards =
    '<section class="grid grid--3">' +
      cardImpacto('verde', 'check', formatarNumero(ind.digitalizados), 'Processos digitalizados', 'de ' + formatarNumero(ind.total) + ' cadastrados') +
      cardImpacto('verde', 'sheet', formatarNumero(ind.folhasEvitadas), 'Folhas evitadas', ind.digitalizados + ' × ' + FOLHAS_POR_PROCESSO + ' folhas') +
      cardImpacto('azul', 'printer', formatarNumero(ind.impressoesEvitadas), 'Impressões evitadas', 'estimativa de 1 folha = 1 impressão') +
      cardImpacto('verde', 'money', formatarMoeda(ind.economia), 'Economia estimada', formatarNumero(ind.folhasEvitadas) + ' × ' + formatarMoeda(CUSTO_POR_FOLHA)) +
      cardImpacto('azul', 'percent', ind.percentual + '%', 'Percentual de digitalização', 'digitalizados ÷ total') +
      cardImpacto('verde', 'recycle', ind.reducaoPapel + '%', 'Redução estimada de papel', 'baseada no % digitalizado') +
    '</section>';

  const detalhe =
    '<section class="card">' +
      '<div class="card__head">' + icon('info') + '<h3>Como as estimativas são calculadas</h3></div>' +
      '<div class="calc-grid">' +
        '<div class="calc-item"><span>Folhas evitadas</span><strong>' + ind.digitalizados + ' processos × ' + FOLHAS_POR_PROCESSO + ' = ' + formatarNumero(ind.folhasEvitadas) + '</strong></div>' +
        '<div class="calc-item"><span>Economia estimada</span><strong>' + formatarNumero(ind.folhasEvitadas) + ' folhas × ' + formatarMoeda(CUSTO_POR_FOLHA) + ' = ' + formatarMoeda(ind.economia) + '</strong></div>' +
        '<div class="calc-item"><span>Percentual de digitalização</span><strong>' + ind.digitalizados + ' ÷ ' + ind.total + ' × 100 = ' + ind.percentual + '%</strong></div>' +
      '</div>' +
      '<p class="aviso-academico">' + icon('info') + 'Valores estimados para fins acadêmicos. As constantes ' +
        '(10 folhas por processo e ' + formatarMoeda(CUSTO_POR_FOLHA) + ' por folha) são referências didáticas.</p>' +
    '</section>';

  content.innerHTML = fluxo + cards + detalhe;
}
