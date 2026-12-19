# Camel Joyería · Tema Shopify (Online Store 2.0)

Tema próprio da H&M Studios, convertido a partir do site estático `../site/` (mesma identidade: marfim/creme/dourado, Cormorant Garamond + Jost, nó dourado, motion calmo). Agora com **comércio real do Shopify**: produtos, coleções, carrinho (gaveta lateral), checkout, portes por país, pagamentos e painel de administração para a cliente.

- Idioma da loja: espanhol (`locales/es.default.json`) + inglês (`en.json`).
- Todos os textos da home são editáveis em **Loja online > Temas > Personalizar**.
- Demo com motion forçado (para PCs com "reduzir movimento" ligado): adicionar `?motion=1` ao URL.

---

## 1. Subir o tema

### Opção A: ZIP (mais simples)
1. Usar `../shopify-theme.zip` (as pastas `layout/`, `sections/`, `snippets/`, `templates/`, `assets/`, `config/`, `locales/` estão **na raiz do zip**, sem pasta-mãe; é obrigatório para o Shopify aceitar).
2. Admin Shopify > **Loja online > Temas > Adicionar tema > Carregar ficheiro zip**.
3. Em "Personalizar" rever a home e depois **Publicar**.

> Se for preciso refazer o zip: selecionar o *conteúdo* da pasta `shopify-theme/` (não a pasta) e comprimir. O `README.md` pode ir ou não, é ignorado.

### Opção B: Shopify CLI (para desenvolver)
```bash
npm install -g @shopify/cli@latest
cd shopify-theme
shopify theme dev --store=NOME-DA-LOJA.myshopify.com   # pré-visualização local com hot reload
shopify theme check                                     # validação (0 erros neste momento)
shopify theme push --unpublished                        # envia como tema novo, não publicado
shopify theme push --theme <ID>                         # atualiza um tema existente
```

---

## 2. Primeiros produtos (criar já)

Admin > **Produtos > Adicionar produto**:

| Produto | Tipo de produto | Preço | Preço de comparação* | Coleção |
|---|---|---|---|---|
| Pendientes Argolla Trenzada | Pendientes | 12,99 € | 16,24 € | Pendientes |
| Bolsos Camel | Bolsos | 35,00 € | 43,75 € | Bolsos |

\* Os preços riscados foram calculados a partir do "20 % de descuento" do TikTok Shop: **confirmar com a Camila**.

- O selo "-20 %" é **calculado automaticamente** a partir do preço de comparação (não é preciso escrevê-lo).
- **Tipo de produto** é importante: define o chip de filtro na home e a ilustração dourada usada quando o produto não tem foto (Pendientes→argollas, Collares→collar, Anillos→anillo, Pulseras→pulsera, Bolsos→bolso, Gafas→gafas, Relojes→reloj).
- Fotos: quadradas, **mín. 1200×1200 px** (as atuais do TikTok têm 174×162 e ficam pixelizadas na ficha de produto). Em Ajustes do tema > Tarjetas de producto escolher "Enmarcadas" (passe-partout, bom para fotos pequenas) ou "A sangre" (fotos grandes).
- Peso do produto: preencher (ex. 0,05 kg brincos, 0,4 kg bolso) para os portes por peso funcionarem.
- Variantes (tamanhos de anel, cores): aparecem como botões; as combinações esgotadas ficam riscadas.

Enquanto a loja não tem produtos, a secção "Colección" da home mostra 8 peças de exemplo (as 2 reais + ilustrações), que desaparecem sozinhas ao criar o primeiro produto.

---

## 3. Coleções e carrossel de categorias

1. **Produtos > Coleções > Criar coleção** (automáticas recomendadas: condição "Tipo de produto é igual a …"): **Pendientes, Collares, Anillos, Pulseras, Bolsos, Gafas, Relojes**.
2. Personalizar > Home > **Carrusel de categorías**: em cada bloco escolher a coleção correspondente. A ilustração de cada bloco fica como está; se quiserem foto, carregar em "Foto" (vertical 4:5) ou ativar "Usar la imagen de la colección".
3. **Colección destacada**: por defeito mostra todos os produtos e chips por tipo. Para chips por coleção: "Filtros rápidos" = "Por colecciones" e adicionar blocos "Chip de colección".
4. Hero > **Producto destacado**: escolher "Pendientes Argolla Trenzada" (ficha flutuante "Novedad · -20 %").
5. Banda TikTok > **Producto 1 / 2**: Pendientes Argolla Trenzada e Bolsos Camel.

### Filtros na página de coleção
Instalar a app gratuita **Shopify Search & Discovery** > Filtros > adicionar: Disponibilidade, Preço, Tipo de produto (e Cor/Material se usarem metacampos). O tema mostra-os automaticamente (`collection.filters`) com ordenação e paginação.

---

## 4. Menus (Loja online > Navegação)

- **main-menu** (cabeçalho): Colección (/collections/all), Categorías (submenu com as 7 coleções → aparece como dropdown no PC e acordeão no móvel), Nosotros (página), Contacto (página com modelo `page.contact`).
- **footer**: Buscar, Contacto, Envíos, Preguntas frecuentes…
- **Legal** (criar e escolher no rodapé > "Menú legal"): Aviso legal, Política de privacidad, Política de cookies, Envíos, Reembolsos, Términos. Se ficar vazio, o rodapé lista automaticamente as políticas de Ajustes > Políticas.

Página de contacto: Loja online > Páginas > Adicionar página "Contacto" > Modelo **page.contact** (formulário Shopify + bloco WhatsApp).

---

## 5. Portes por destino (Definições > Envio e entrega)

O carrinho mostra "Impuestos incluidos. Envío calculado en el checkout." e o **Shopify calcula os portes no checkout** conforme o país. Configurar em **Perfil de envio geral > Zonas**:

| Zona | Países | Tarifa sugerida (confirmar com a cliente) |
|---|---|---|
| España | Espanha (península; criar zona à parte para Baleares/Canárias se necessário) | ex. 3,95 € · grátis a partir de X € |
| Portugal | Portugal | ex. 5,95 € |
| Resto UE | restantes países da UE | ex. 7,95–9,95 € (por peso) |
| Resto del mundo | opcional | ex. 14,95 € ou desativado |

- **Envio grátis**: em cada zona, "Adicionar tarifa" > Condição "Com base no preço do pedido" mínimo X € > preço 0 €.
- A barra "Te faltan X € para el envío gratis" é só visual: definir o mesmo valor em **Personalizar > Ajustes do tema > Bolsa (carrito) > Envío gratis a partir de (€)** (0 = escondida).
- Impostos: Definições > Impostos e taxas > Espanha/UE, "Incluir impostos nos preços" ativo (IVA incluído, como exige a UE para B2C). Para vender para a UE acima do limite OSS, ativar o registo OSS.

---

## 6. Pagamentos (Definições > Pagamentos)

- **Shopify Payments** (cartão, Apple Pay, Google Pay, Shop Pay; disponível em Espanha). Recomendado.
- **PayPal**: ativar em "Métodos de pagamento adicionais".
- **Bizum**: não é nativo; via apps/gateways espanhóis (ex. Redsys/Bizum de terceiros na Shopify App Store) se a cliente pedir.
- Os botões "Comprar ya" (pagamento rápido) aparecem na ficha de produto automaticamente quando os métodos estão ativos (pode desligar-se na secção Ficha de producto).

---

## 7. Páginas legais UE (Definições > Políticas)

Usar os geradores do Shopify para **Reembolso, Privacidade, Termos do serviço, Envio** e **Informações de contacto** (obrigatório na UE: nome, NIF, morada, email). Criar ainda páginas "Aviso legal" e "Política de cookies" e ligar tudo no menu Legal. Banner de cookies: Definições > Privacidade do cliente > Banner de cookies (ativar para UE).

---

## 8. Mercados e traduções

- Definições > **Mercados**: España como mercado principal; adicionar "Europa" (moedas locais opcionais). O seletor de país/moeda no rodapé aparece sozinho quando há mais de um país.
- Idiomas: Definições > Idiomas > adicionar Inglês/Português e traduzir com a app gratuita **Translate & Adapt**. O tema já traz `en.json` com todos os textos da interface.

---

## 9. Ajustes do tema (Personalizar > Ajustes do tema)

- **Logotipo e intro**: logotipo vetorial por defeito (recomendado). Animação de entrada liga/desliga (só aparece na home, 1× por sessão, ≤ 2 s, salta com qualquer toque).
- **Cores**: marfim, creme, areia, latte, taupe, espresso, ouros.
- **Tipografia**: Cormorant Garamond + Jost (Google Fonts).
- **Bolsa**: gaveta lateral (recomendado) ou página de carrinho; envio grátis; barra móvel.
- **Contacto**: número de WhatsApp (34684765061), usado nos botões "¿Dudas? Escríbenos por WhatsApp", hero, presente e contacto. **As encomendas agora fazem-se pelo checkout do Shopify**, o WhatsApp fica só para dúvidas.
- **Redes sociais**: TikTok e Instagram (já preenchidos), usados também no JSON-LD (`sameAs`).
- **SEO**: imagem para partilhar (1200×630), slogan, descrição. Preencher também Loja online > Preferências (título e meta descrição da home).

Títulos das secções: `|` separa linhas e `*palavra*` fica em itálico dourado. Ex.: `Joyas de acero|que *brillan*|contigo`.

---

## 10. Canal TikTok (opcional, depois)

Instalar a app **TikTok** (Shopify App Store) para sincronizar o catálogo com o TikTok Shop / anúncios e o pixel. Os produtos continuam a ser geridos só no Shopify. Até lá, o botão "Ver en TikTok Shop" aponta para https://bit.ly/mitiendacamel (editável na secção Banda TikTok).

---

## Estrutura

```
layout/        theme.liquid (meta SEO, JSON-LD, fontes, intro, grupos header/footer, gaveta), password.liquid
templates/     index, product, collection, list-collections, cart, search, page, page.contact, blog, article,
               404, password (.json), gift_card.liquid, customers/* (login, register, account, order,
               addresses, reset_password, activate_account)
sections/      header, announcement-bar, footer, header-group.json, footer-group.json,
               hero, promises, category-carousel, featured-collection, gift-editorial, why-steel,
               tiktok-band, care-tips, faq (+ FAQPage JSON-LD), contact-cta, contact-form,
               main-product, related-products, main-collection, main-list-collections, main-cart,
               main-search, predictive-search, main-page, main-blog, main-article, main-404,
               main-password, cart-drawer, cart-count, main-login/register/account/order/addresses/…
snippets/      logo-camel, svg-defs (biblioteca SVG), jewel-art, art-key, product-card,
               product-card-placeholder, price, cart-line-item, facets, pagination, free-shipping,
               meta-tags, structured-data, title-lines, whatsapp-link, mobile-bar, address-fields, icon-*
assets/        base.css, theme.js, favicon.svg, demo-*.jpg (só para as tarjetas de exemplo)
config/        settings_schema.json, settings_data.json
locales/       es.default.json, en.json, es.default.schema.json, en.schema.json
```

### Como funciona o carrinho
- "Añadir a la bolsa" (ficha) e "+" (tarjetas) usam `POST /cart/add.js` com `sections=cart-drawer,cart-count` (Section Rendering API): a gaveta e o contador são re-renderizados pelo servidor numa só chamada; miniatura voa até ao ícone da bolsa.
- Quantidades/remover: `POST /cart/change.js` (por `line_item.key`) com as mesmas secções.
- "Finalizar compra" envia o formulário do carrinho com `name="checkout"` → `/checkout` do Shopify.
- Produtos com várias variantes mostram "→" na tarjeta (abre a ficha para escolher).

## Notas / pendentes
- Confirmar preços riscados e tarifas de envio com a cliente.
- Trocar as fotos de 174 px por fotos de produto ≥ 1200 px.
- Preencher NIF/morada em Definições > Políticas > Informações de contacto.
- Se a loja usar as **novas contas de cliente** (padrão em lojas novas), as páginas `customers/*` não são usadas (o Shopify trata do login); ficam no tema para contas clássicas.
