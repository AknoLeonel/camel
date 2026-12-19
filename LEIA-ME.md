# Camel Joyería: site (es-ES)

Loja-montra de página única para a Camel Joyería (joias em aço, bolsos, óculos e relógios; envios de Espanha para toda a Europa). HTML, CSS e JavaScript puros, sem build. A pasta `site/` sobe diretamente para o Vercel.

```
index.html      página única (texto em espanhol), JSON-LD OnlineStore (+ 2 ofertas reais) + FAQPage
css/style.css   estilos, mobile first (375 → 768 → 1100)
js/main.js      catálogo (array PRODUCTOS), filtros, vista rápida, bolsa, motion
favicon.svg     nó dourado sobre creme
img/            produto-pendientes-argolla.jpg e produto-bolsos.jpg (fotos reais do TikTok Shop),
                logo-camel.jpg (OG/JSON-LD), emblema.jpg e post-aneis.jpg (não usados)
```

Demo com motion forçado (para PCs com "reduzir movimento" ligado): `…/?motion=1`.

## Identidade (versão "clean", pedida pela Camila: "algo más clean", "sin verde")

- Paleta quente e neutra, **sem verde**: marfim `#faf6f0`, creme `#f3ebe0`, areia `#e6d6c3`, latte `#cbb49a`, taupe `#6b5a4a` (texto), espresso `#2a211a` (títulos e a única faixa escura, a do TikTok). Dourado champanhe em gradiente (`#f1dca8 → #c7a25a → #9a7638`) só no logótipo, linhas finas, detalhes e botão principal.
- Textura de mármore muito subtil (SVG `feTurbulence` em data-URI, variável `--marble` no CSS) no arco do hero, peanas, cartões e contacto.
- Tipografia: Cormorant Garamond 300/400 (títulos, itálico nas palavras de destaque) + Jost 300/400 (texto, etiquetas em maiúsculas com muito tracking).
- Linguagem visual tirada do TikTok dela: peças douradas sobre **peana de pedra/mármore**, com o logótipo CAMEL gravado ao fundo (arco do hero). Cartões em creme com cantos suaves; as categorias em forma de arco.
- Tagline: **"Tu estilo, tu esencia CAMEL"**.

### Fotos reais vs. ilustrações

- As 2 fotos reais são pequenas (174×162). Por isso aparecem sempre **emolduradas a ≤ 200 px** (passe-partout creme) nos cartões, na vista rápida, na ficha "Novedad" do hero e no telemóvel da faixa TikTok — nunca ampliadas.
- As outras 10 peças são **demonstração** com ilustração SVG (peça dourada sobre peana). Nota na página: "Las piezas dibujadas son imágenes ilustrativas".

## Motion (calmo: luxo = contenção)

- Intro em marfim ≤ 2 s: o nó desenha-se (4 fios), a linha de pavé acende ponto a ponto, letras CAMEL sobem. Salta com qualquer toque/scroll.
- Hero: título sobe linha a linha, arco entra com fade + zoom 1.04 → 1; **paralaxe suave** em 3 camadas (logo ao fundo, peana, argolas) com o scroll e, no PC, com o rato (poucos px); **reflexo de luz** que atravessa as argolas a cada 7 s (pausa quando o hero sai do ecrã).
- Scroll: fades/subidas lentas (0,8–1,1 s), palavras em itálico aparecem depois do título, contador de seguidores do TikTok (0 → 614).
- Cartões (rato): zoom suave da imagem + sombra a levantar; botão dourado com brilho único ao passar.
- Adicionar à bolsa: miniatura (foto real ou ilustração) voa até ao ícone da bolsa; bolsa = gaveta lateral no PC e folha de baixo no telemóvel.
- Removido: tilt 3D, brilhos constantes, marquee, linhas douradas animadas, botão magnético.
- `prefers-reduced-motion` desliga tudo (exceto com `?motion=1`). Só `transform`/`opacity` animados.

## Como editar o catálogo

Em `js/main.js`, no topo, o array `PRODUCTOS`. Cada peça:

```js
{ id: "pendientes-argolla-trenzada",   // único, sem espaços
  name: "Pendientes Argolla Trenzada",
  category: "pendientes",              // pendientes | collares | anillos | pulseras | bolsos | gafas | relojes
  price: 12.99,                        // número → "12,99 €" e entra no subtotal; ou "Consultar"
  compareAt: 16.24,                    // opcional: preço antigo riscado
  badge: "-20 %",                      // opcional: etiqueta sobre a foto
  image: "img/produto-pendientes-argolla.jpg", // vazio "" = ilustração
  art: "hoops",                        // ilustração se não houver foto ou a foto falhar
  feats: ["Acero inoxidable", "Waterproof", "Hipoalergénica"], // etiquetas da vista rápida
  desc: "Texto curto da vista rápida." }
```

- Ilustrações disponíveis (`art`): hoops, huggies, necklace, chain, ring, band, bracelet, tennis, bag, glasses, watch.
- Para acrescentar uma peça, copiar um bloco e mudar os campos. Os filtros e a bolsa funcionam sozinhos.
- **Subtotal** na bolsa só aparece quando todas as peças da bolsa têm preço numérico (ex.: 1 argola + 1 bolso = 47,99 €). Caso contrário mostra "Consultar precio".
- A bolsa guarda-se no `localStorage` (`camel-bolsa`, país em `camel-pais`).
- "Finalizar pedido por WhatsApp" envia para `wa.me/34684765061`: "¡Hola Camel! Me gustaría pedir: • 1 × Pendientes Argolla Trenzada (Pendientes) – 12,99 € … Subtotal … Envío a: [país]". Peças sem preço vão como "precio a consultar".
- A ficha do hero e o telemóvel da faixa TikTok têm texto fixo no `index.html` (nome/preço): se o preço mudar, atualizar lá também (procurar "12,99").

## Fotos esperadas (`img/`)

| Ficheiro | Proporção | O que mostrar |
|---|---|---|
| `produto-<id>.jpg` | quadrada ou 4:5, **≥ 1200 px** | peça sobre a peana/mármore creme, como no TikTok |
| originais das 2 fotos atuais em alta resolução | — | para poder mostrá-las maiores |
| `img/og.jpg` | 1200×630 | logótipo + 2–3 peças (depois trocar `og:image`/`twitter:image`) |

Com fotos ≥ 1200 px, pode-se tirar o limite de 200 px: em `css/style.css`, regra `.ph` (`max-width: 200px`).

## TODO (confirmar com a Camila)

1. **Preços riscados** das 2 peças reais (16,24 € e 43,75 €): foram **calculados** a partir do "20 % de descuento" que aparece no TikTok Shop (12,99 / 0,8 e 35 / 0,8). Confirmar os preços originais ou se o desconto continua.
2. **Fotos em alta resolução** e restantes produtos reais (nomes, preços, fotos). As 10 peças com ilustração são de demonstração.
3. Confirmar o texto das descrições das 2 peças reais (escrito a partir das fotos).
4. **Envios**: prazos e custos por país (FAQ).
5. **Métodos de pagamento** (FAQ).
6. **Política de trocas e devoluções** (FAQ e link "Envíos y devoluciones").
7. **Páginas legais obrigatórias para loja online na UE**: Aviso legal, Privacidad, Cookies, Envíos y devoluciones (hoje os links apontam para `#`).
8. **Domínio**: trocar `DOMINIO-DO-CLIENTE.es` em `index.html` (canonical, hreflang, OG, JSON-LD), `robots.txt` e `sitemap.xml`.
9. Confirmar que o **WhatsApp +34 684 76 50 61** pode ser público.
10. Pedir o **logótipo em vetor** (SVG/AI/PDF) para afinar o SVG recriado e gerar `og.jpg`.
11. Confirmar o link da loja `bit.ly/mitiendacamel` ("Ver en TikTok Shop" / "Comprar en nuestra tienda") e o perfil principal **@cameljoyeria** no TikTok (614 seguidores no momento; o número está fixo no HTML).

## Publicar no Vercel

1. Criar um projeto novo no Vercel e importar o repositório (ou arrastar a pasta `site/`).
2. Framework preset: **Other**. Build command: vazio. Output directory: `.` (raiz de `site/`).
3. O `vercel.json` já ativa `cleanUrls` e cache longo para `/img`, `/css` e `/js`. Ao trocar CSS/JS, acrescentar `?v=2` no `index.html` se precisar de efeito imediato.
4. Ligar o domínio e atualizar o TODO 8.

## Verificação feita (versão clean)

- 375 px e 1280 px: `scrollWidth` = `innerWidth` (375/375 e 1280/1280); consola sem erros; JSON-LD válido (2 blocos); nenhuma imagem partida.
- Filtro "Bolsos" mostra só "Bolsos Camel" (foto real); vista rápida com foto, preço, riscado e "-20 %".
- Bolsa com 1 argola + 1 bolso: subtotal **47,99 €**; mensagem WhatsApp com preços unitários e subtotal; com uma peça sem preço, subtotal "Consultar precio" e "precio a consultar" na mensagem; persistência depois de recarregar.
- `grep` por verde (#0e3b32, #0a2b25, emerald/esmeralda/green/verde) em HTML/CSS/SVG/JS: 0.
- `node --check js/main.js` OK.
