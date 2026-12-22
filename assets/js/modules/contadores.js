/**
 * contadores.js
 * Anima números de 0 até o valor final.
 *
 * Uso no HTML:
 *   <strong data-contador data-alvo="25" data-prefixo="+">+25</strong>
 *   <strong data-contador data-ano-inicio="1997" data-prefixo="+">+29</strong>
 *
 * Com data-ano-inicio o valor é calculado pelo ano atual (anos de casa),
 * então o número se atualiza sozinho a cada ano.
 */
(function (Pedrao) {
  'use strict';

  const DURACAO_MS = 1600;

  /** Desacelera no final da animação. */
  const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);

  function valorFinal(el) {
    const anoInicio = parseInt(el.dataset.anoInicio, 10);
    if (!Number.isNaN(anoInicio)) return new Date().getFullYear() - anoInicio;
    return parseInt(el.dataset.alvo, 10);
  }

  function animar(el, alvo, prefixo) {
    let inicio = null;

    const passo = (agora) => {
      if (inicio === null) inicio = agora;
      const progresso = Math.min((agora - inicio) / DURACAO_MS, 1);
      el.textContent = prefixo + Math.round(alvo * easeOutCubic(progresso));
      if (progresso < 1) requestAnimationFrame(passo);
    };

    requestAnimationFrame(passo);
  }

  Pedrao.contadores = {
    init() {
      document.querySelectorAll('[data-contador]').forEach((el) => {
        const alvo = valorFinal(el);
        const prefixo = el.dataset.prefixo || '';
        if (Number.isNaN(alvo)) return;

        if (Pedrao.utils.reduzMovimento()) {
          el.textContent = prefixo + alvo;
        } else {
          animar(el, alvo, prefixo);
        }
      });
    },
  };
})(window.Pedrao);
