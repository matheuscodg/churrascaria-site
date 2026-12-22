/**
 * voltar-topo.js
 * Mostra o botão "voltar ao topo" depois de rolar a página e, ao clicar,
 * volta ao início e devolve o foco ao cabeçalho (acessibilidade no teclado).
 */
(function (Pedrao) {
  'use strict';

  const ROLAGEM_MINIMA = 600; // px rolados até o botão aparecer

  Pedrao.voltarTopo = {
    init() {
      const botao = document.querySelector('.voltar-topo');
      if (!botao) return;

      const atualizar = () => botao.classList.toggle('visivel', window.scrollY > ROLAGEM_MINIMA);
      window.addEventListener('scroll', atualizar, { passive: true });
      atualizar();

      botao.addEventListener('click', (evento) => {
        evento.preventDefault();
        window.scrollTo({ top: 0, behavior: Pedrao.utils.reduzMovimento() ? 'auto' : 'smooth' });

        const primeiroLink = document.querySelector('.site-header a');
        if (primeiroLink) primeiroLink.focus({ preventScroll: true });
      });
    },
  };
})(window.Pedrao);
