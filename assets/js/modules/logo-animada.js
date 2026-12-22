/**
 * logo-animada.js
 * Efeitos da logo do topo da página:
 * - inclinação 3D acompanhando o mouse (só em dispositivos com mouse);
 * - faíscas da brasa subindo, desenhadas em <canvas>.
 * Os dois efeitos ficam desligados quando o usuário prefere menos movimento.
 */
(function (Pedrao) {
  'use strict';

  const INCLINACAO_MAXIMA = 14; // graus
  const MAX_FAISCAS = 55;

  /* ---------- Inclinação 3D ---------- */
  function iniciarInclinacao(logo) {
    if (!Pedrao.utils.temHover()) return;

    const area = logo.closest('.hero') || logo;
    const { limitar } = Pedrao.utils;

    area.addEventListener('mousemove', (evento) => {
      const caixa = logo.getBoundingClientRect();
      const x = limitar((evento.clientX - (caixa.left + caixa.width / 2)) / caixa.width, -1, 1);
      const y = limitar((evento.clientY - (caixa.top + caixa.height / 2)) / caixa.height, -1, 1);
      logo.style.transform =
        `perspective(900px) rotateY(${x * INCLINACAO_MAXIMA}deg) rotateX(${-y * INCLINACAO_MAXIMA}deg)`;
    });

    area.addEventListener('mouseleave', () => {
      logo.style.transform = '';
    });
  }

  /* ---------- Faíscas (canvas) ---------- */
  function iniciarFaiscas(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let largura = 0;
    let altura = 0;
    let visivel = true;
    const faiscas = [];

    function medir() {
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = largura * dpr;
      canvas.height = altura * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function novaFaisca() {
      return {
        x: largura / 2 + (Math.random() - 0.5) * largura * 0.22,
        y: altura * 0.9,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.6 + Math.random() * 1.4),
        vida: 0,
        vidaMaxima: 90 + Math.random() * 90,
        raio: 0.8 + Math.random() * 2.2,
      };
    }

    function desenhar(f, opacidade) {
      const brilho = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.raio * 4);
      brilho.addColorStop(0, `rgba(255, 220, 140, ${opacidade})`);
      brilho.addColorStop(0.4, `rgba(244, 162, 40, ${opacidade * 0.8})`);
      brilho.addColorStop(1, 'rgba(224, 104, 26, 0)');
      ctx.fillStyle = brilho;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.raio * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    function quadro() {
      if (visivel) {
        ctx.clearRect(0, 0, largura, altura);
        if (faiscas.length < MAX_FAISCAS) faiscas.push(novaFaisca());

        for (let i = faiscas.length - 1; i >= 0; i--) {
          const f = faiscas[i];
          f.vida++;
          f.x += f.vx + Math.sin((f.vida + i) / 12) * 0.35;
          f.y += f.vy;

          const opacidade = 1 - f.vida / f.vidaMaxima;
          if (opacidade <= 0) {
            faiscas.splice(i, 1);
          } else {
            desenhar(f, opacidade);
          }
        }
      }
      requestAnimationFrame(quadro);
    }

    // Pausa o desenho quando a logo sai da tela (economiza bateria).
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entradas) => {
        visivel = entradas[0].isIntersecting;
      }).observe(canvas);
    }

    medir();
    window.addEventListener('resize', medir);
    requestAnimationFrame(quadro);
  }

  Pedrao.logoAnimada = {
    init() {
      const logo = document.querySelector('.logo-animada');
      if (!logo || Pedrao.utils.reduzMovimento()) return;

      iniciarInclinacao(logo);

      const canvas = logo.querySelector('.logo-animada__faiscas');
      if (canvas) iniciarFaiscas(canvas);
    },
  };
})(window.Pedrao);
