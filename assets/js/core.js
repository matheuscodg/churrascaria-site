/**
 * core.js
 * Cria o namespace global do site (window.Pedrao) e utilitários usados
 * pelos módulos. Deve ser o primeiro script do site a carregar.
 *
 * Por que namespace e não ES modules (import/export)?
 * ES modules não funcionam ao abrir o index.html direto do computador
 * (protocolo file://). Com o namespace o site abre com dois cliques
 * e também funciona normalmente em qualquer hospedagem.
 */
(function (window) {
  'use strict';

  const Pedrao = window.Pedrao || {};

  Pedrao.utils = {
    /** O usuário pediu ao sistema para reduzir animações? */
    reduzMovimento() {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /** O dispositivo tem mouse (hover real)? */
    temHover() {
      return window.matchMedia('(hover: hover)').matches;
    },

    /** Limita um número entre mínimo e máximo. */
    limitar(valor, minimo, maximo) {
      return Math.max(minimo, Math.min(maximo, valor));
    },
  };

  window.Pedrao = Pedrao;
})(window);
