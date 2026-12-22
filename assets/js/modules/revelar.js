/**
 * revelar.js
 * Faz os elementos com a classe .revela aparecerem suavemente ao entrar
 * na tela. Sem suporte a IntersectionObserver, ou com movimento reduzido,
 * tudo é mostrado de imediato.
 */
(function (Pedrao) {
  'use strict';

  const CLASSE_VISIVEL = 'visivel';

  Pedrao.revelar = {
    init() {
      const elementos = document.querySelectorAll('.revela');
      if (!elementos.length) return;

      const mostrar = (el) => el.classList.add(CLASSE_VISIVEL);

      if (!('IntersectionObserver' in window) || Pedrao.utils.reduzMovimento()) {
        elementos.forEach(mostrar);
        return;
      }

      const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          mostrar(entrada.target);
          observador.unobserve(entrada.target);
        });
      }, { threshold: 0.15 });

      elementos.forEach((el) => observador.observe(el));
    },
  };
})(window.Pedrao);
