/**
 * main.js
 * Ponto de entrada: inicia cada módulo de assets/js/modules/.
 * Um erro em um módulo é registrado no console e não impede os outros.
 *
 * Para criar um módulo novo:
 *   1. crie assets/js/modules/meu-modulo.js definindo Pedrao.meuModulo = { init() {...} };
 *   2. adicione o <script defer> dele no HTML, antes do main.js;
 *   3. inclua 'meuModulo' na lista MODULOS abaixo.
 */
(function (Pedrao) {
  'use strict';

  const MODULOS = ['menu', 'voltarTopo', 'revelar', 'contadores', 'logoAnimada', 'anoAtual'];

  function iniciar() {
    MODULOS.forEach((nome) => {
      const modulo = Pedrao[nome];
      if (!modulo || typeof modulo.init !== 'function') return;

      try {
        modulo.init();
      } catch (erro) {
        console.error(`[Pedrao] Falha ao iniciar o módulo "${nome}":`, erro);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window.Pedrao);
