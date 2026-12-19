# Camel Joyería: site (es-ES)

Loja-montra de página única para a Camel Joyería (joias em aço, envios de Espanha para toda a Europa). HTML, CSS e JavaScript puros, sem build. A pasta `site/` sobe diretamente para o Vercel.

```
index.html      página única (texto em espanhol), JSON-LD OnlineStore + FAQPage
css/style.css   estilos, mobile first (375 → 768 → 1100)
js/main.js      catálogo (array PRODUCTOS), filtros, vista rápida, bolsa, motion
favicon.svg     nó dourado sobre verde-esmeralda
img/            logo-camel.jpg (OG/JSON-LD), emblema.jpg (Instagram), post-aneis.jpg (não usado)
```

Demo com motion forçado (para PCs com "reduzir movimento" ligado): `…/?motion=1`.

## Identidade

- Paleta: marfim `#f7f1e8`/`#efe6d8`, esmeralda `#0e3b32`/`#0a2b25`, nude `#e9cdb8`, tinta `#1b1712`, dourado champanhe em gradiente (`#f3dfae → #c9a45c → #8c6a2e`).
- Tipografia: Cormorant Garamond (títulos, itálico nas palavras de destaque) + Jost (texto e etiquetas).
- Logótipo recriado em SVG inline (nó de 4 fios dourados + linha de brilhantes; "CAMEL" em serifa com gradiente). O raster original fica só para OG/JSON-LD.
- Sem fotos de produto: as joias (anel solitário, eternity, colares, argolas, pulseiras, estojo de veludo) são ilustrações SVG no `<svg class="sprite">` do `index.html`. Servem de placeholder até chegarem as fotos.

## Como editar o catálogo

Em `js/main.js`, no topo, o array `PRODUCTOS`. Cada peça:

```js
{ id: "anillo-solitario",            // único, sem espaços
  name: "Anillo Solitario",
  category: "anillos",               // anillos | collares | pendientes | pulseras
  price: "Consultar",                // ou número: 29.9 → "29,90 €" e subtotal na bolsa
  image: "img/productos/anillo-solitario.jpg", // vazio "" = ilustração
  art: "ring", bg: "emerald", metal: "gold",   // ilustração usada sem foto / se a foto falhar
  desc: "Texto curto da vista rápida." }
```

- Para acrescentar uma peça, copiar um bloco e mudar os campos. Os filtros e a bolsa funcionam sozinhos.
- A bolsa guarda-se no `localStorage` do visitante (`camel-bolsa`). Se mudar o `id` de uma peça, ela desaparece das bolsas antigas, o que é intencional.
- O botão "Finalizar pedido por WhatsApp" envia para `wa.me/34684765061` a lista ("¡Hola Camel! Me gustaría pedir: … Envío a: [país]").

## Fotos esperadas (`img/productos/`)

| Ficheiro | Proporção | O que mostrar |
|---|---|---|
| `<id-da-peça>.jpg` | quadrada ou 4:5, ≥ 1200 px | peça isolada sobre fundo marfim/branco, luz suave |
| `img/og.jpg` | 1200×630 | logótipo + 2–3 peças, para partilhas (depois trocar nas meta `og:image`/`twitter:image`) |

Se uma foto não existir, a ilustração fica no lugar (sem erros).

## TODO (confirmar com a Camila)

1. **Fotos reais dos produtos** (ver tabela acima).
2. **Nomes e preços reais** das peças. As 8 atuais são de **demonstração** ("Imágenes ilustrativas" aparece na página).
3. **Envios**: prazos e custos por país (FAQ "¿Enviáis a toda Europa?").
4. **Métodos de pagamento** (FAQ).
5. **Política de trocas e devoluções** (FAQ e link "Envíos y devoluciones").
6. **Páginas legais obrigatórias para loja online na UE**: Aviso legal, Privacidad, Cookies, Envíos y devoluciones. Hoje os links do rodapé apontam para `#`.
7. **Domínio**: trocar `DOMINIO-DO-CLIENTE.es` em `index.html` (canonical, hreflang, OG, JSON-LD), `robots.txt` e `sitemap.xml`.
8. Confirmar que o **WhatsApp +34 684 76 50 61** pode ser público.
9. Pedir o **logótipo em vetor** original (SVG/AI/PDF) para afinar o SVG recriado e gerar `og.jpg`.
10. Confirmar se a loja `bit.ly/mitiendacamel` (hoje redireciona para o TikTok @camel.joyera2) é o link de compra definitivo.

## Publicar no Vercel

1. Criar um projeto novo no Vercel e importar o repositório (ou arrastar a pasta `site/`).
2. Framework preset: **Other**. Build command: vazio. Output directory: `.` (raiz de `site/`).
3. O `vercel.json` já ativa `cleanUrls` e cache longo para `/img`, `/css` e `/js`. Ao trocar CSS/JS, os visitantes recebem a versão nova até 7 dias depois; se precisar de efeito imediato, mudar o nome do ficheiro ou acrescentar `?v=2` no `index.html`.
4. Ligar o domínio e atualizar o TODO 7.

## Verificação feita

- 375 px e 1280 px sem scroll lateral; consola sem erros; JSON-LD válido (2 blocos).
- Filtros, vista rápida, bolsa (quantidades, remover, país, persistência após recarregar) e mensagem do WhatsApp testados.
- `prefers-reduced-motion`: intro e animações desligadas, conteúdo todo visível.
