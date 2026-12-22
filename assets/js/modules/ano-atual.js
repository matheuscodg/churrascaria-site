/**
 * ano-atual.js
 * Preenche os elementos com [data-ano-atual] com o ano corrente
 * (ex.: o "© 2026" do rodapé), para não precisar editar todo ano.
 */
(function (Pedrao) {
  'use strict';

  Pedrao.anoAtual = {
    init() {
      const ano = String(new Date().getFullYear());
      document.querySelectorAll('[data-ano-atual]').forEach((el) => {
        el.textContent = ano;
      });
    },
  };
})(window.Pedrao);
