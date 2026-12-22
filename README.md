# Site Churrasquinho do Pedrão (HTML, CSS, JS e Bootstrap)

Landing page do Churrasquinho do Pedrão (Natal/RN, desde 1997), feita em HTML, CSS e
JavaScript puros com **Bootstrap 5.3**. É uma refatoração do tema WordPress
`churrasquinho-pedrao`, com o mesmo conteúdo e o mesmo visual, e não precisa de
PHP, banco de dados nem build.

## Como abrir

- **No computador:** dê dois cliques em `index.html`. Precisa de internet, porque o
  Bootstrap, as fontes (Google Fonts), as fotos (Unsplash) e o mapa vêm de CDNs.
- **Na hospedagem:** envie o conteúdo desta pasta para a raiz do site (`public_html`).
  Funciona em qualquer hospedagem de arquivos estáticos (cPanel, Netlify, Vercel,
  GitHub Pages...).
- **404:** em hospedagem Apache, crie um `.htaccess` na raiz com
  `ErrorDocument 404 /404.html` para usar a página de erro.

## Estrutura de pastas

```
3-Site-HTML-Bootstrap/
├── index.html                  página única (landing page)
├── 404.html                    página de "não encontrado"
├── README.md
└── assets/
    ├── css/                    carregados nesta ordem:
    │   ├── variables.css       1. cores, fontes, medidas e variáveis do Bootstrap
    │   ├── base.css            2. elementos globais, tipografia, botões, utilitários
    │   ├── components.css      3. menu, logo animada, card do cardápio, depoimento, voltar ao topo
    │   └── sections.css        4. estilos de cada seção, na ordem da página
    ├── js/
    │   ├── core.js             namespace window.Pedrao + utilitários
    │   ├── modules/            uma funcionalidade por arquivo
    │   │   ├── menu.js         fecha o menu mobile ao clicar num link / tecla Esc
    │   │   ├── voltar-topo.js  botão "voltar ao topo"
    │   │   ├── revelar.js      seções aparecendo ao rolar a página
    │   │   ├── contadores.js   números animados (+29 anos, +25 espetinhos)
    │   │   ├── logo-animada.js inclinação 3D e faíscas da brasa (canvas)
    │   │   └── ano-atual.js    ano do rodapé sempre atualizado
    │   └── main.js             inicia todos os módulos
    └── img/
        ├── logo/               logo em WebP (560px e 240px)
        └── icons/              favicon e ícone para iPhone
```

## Do WordPress para cá

| Tema WordPress                         | Site estático                                        |
| -------------------------------------- | ---------------------------------------------------- |
| `header.php` / `footer.php`            | cabeçalho e rodapé dentro do `index.html`            |
| `front-page.php` (arrays em PHP)       | conteúdo escrito direto no `index.html`              |
| `template-parts/logo-animada.php`      | bloco "Logo animada" no `index.html`                 |
| `index.php` (página "Nada por aqui")   | `404.html`                                           |
| `functions.php` (Personalizar > Contato) | textos no HTML; WhatsApp e telefone comentados, prontos para ativar |
| `assets/css/main.css`                  | dividido em 4 arquivos em `assets/css/`              |
| `assets/js/main.js`                    | dividido em módulos em `assets/js/modules/`          |
| menu próprio, grids próprios, `<details>` | navbar, grid, cards, collapse e scrollspy do Bootstrap |
| `logo-transparente.png` (830 KB)       | `logo-pedrao-*.webp` (18 KB e 42 KB)                 |

## Como editar

- **Preços e itens do cardápio:** no `index.html`, seção `SERVIÇOS`. Cada card mostra
  5 itens; os demais ficam dentro do `<div class="collapse">`. Ao mover itens, atualize
  o número em "Ver todos (+N)".
- **Endereço, horário e Instagram:** aparecem em "Onde estamos", no rodapé e nos dados
  estruturados (`application/ld+json`, no `<head>`). Altere nos três lugares.
- **WhatsApp e telefone:** estão comentados (`<!-- ... -->`) em "Onde estamos", na
  chamada final e no rodapé. Troque `5584000000000` pelo número real (55 + DDD + número)
  e remova o comentário.
- **Cores e fontes:** só em `assets/css/variables.css`.
- **Fotos:** as imagens do conteúdo estão nas tags `<img>` do `index.html`; as fotos de
  fundo (topo, happy hour e chamada final) estão na variável `--foto` em
  `assets/css/sections.css`. Para usar fotos reais, coloque-as em `assets/img/fotos/`
  e troque as URLs.

## Boas práticas adotadas

- **HTML semântico:** `header`, `nav`, `main`, `section` com `aria-labelledby`,
  `article`, `blockquote`, `figure`, e hierarquia de títulos h1 > h2 > h3.
- **Acessibilidade:** link "Pular para o conteúdo", foco visível, textos alternativos,
  menu que fecha com Esc, rótulos ARIA, e animações desligadas para quem ativou
  "reduzir movimento" no sistema.
- **Funciona sem JavaScript:** o conteúdo só fica escondido para a animação de entrada
  quando o JS está ativo (classe `.js` no `<html>`).
- **CSS:** tokens de design em variáveis, personalização do Bootstrap pelas variáveis
  CSS `--bs-*` (sem sobrescrever o framework na força), nomes de classe no padrão BEM
  (`bloco__elemento--modificador`) e nenhum estilo inline.
- **JS:** um módulo por funcionalidade, `'use strict'`, sem variáveis globais além de
  `window.Pedrao`, e um erro em um módulo não derruba os outros. Não usa ES modules
  para continuar abrindo com dois cliques (`file://`).
- **Desempenho:** scripts com `defer`, `preconnect` para os CDNs, imagens com
  `width`/`height`, `loading="lazy"` e `srcset` para telas de alta densidade, logo em
  WebP e animação de faíscas pausada fora da tela.
- **Segurança:** Bootstrap carregado do CDN com SRI (`integrity`) e links externos com
  `rel="noopener"`.
- **SEO:** `title` e `description`, Open Graph para compartilhamento e dados
  estruturados do tipo `Restaurant` (Schema.org).

## Antes de publicar, confira

- Cardápio digitado da foto: confira Queijo de coalho (R$ 8,50) e as doses que estavam
  cobertas na foto (Smirnoff, Old Parr).
- WhatsApp e telefone: preencha e descomente (veja "Como editar").
- Dias e horário do happy hour, e se os preços do happy hour continuam valendo.
- Se o endereço é mesmo "Av. Miguel Castro".
- As fotos são de banco de imagens; troque por fotos reais quando puder.
