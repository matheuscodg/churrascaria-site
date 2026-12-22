/**
 * menu.js
 * Complementa o menu (navbar do Bootstrap) no celular:
 * - fecha o menu ao escolher um link;
 * - fecha com a tecla Esc;
 * - mantém o rótulo do botão ("Abrir menu" / "Fechar menu") correto.
 */
(function (Pedrao) {
  'use strict';

  const SELETOR_MENU = '#menu-principal';
  const SELETOR_BOTAO = '.navbar-toggler';

  Pedrao.menu = {
    init() {
      const menu = document.querySelector(SELETOR_MENU);
      const botao = document.querySelector(SELETOR_BOTAO);
      if (!menu || !botao || !window.bootstrap) return;

      const collapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
      const estaAberto = () => menu.classList.contains('show');

      menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          if (estaAberto()) collapse.hide();
        });
      });

      document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && estaAberto()) {
          collapse.hide();
          botao.focus();
        }
      });

      menu.addEventListener('shown.bs.collapse', () => botao.setAttribute('aria-label', 'Fechar menu'));
      menu.addEventListener('hidden.bs.collapse', () => botao.setAttribute('aria-label', 'Abrir menu'));
    },
  };
})(window.Pedrao);
