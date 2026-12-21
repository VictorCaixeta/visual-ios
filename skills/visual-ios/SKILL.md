---
name: visual-ios
description: Aplica um visual inspirado no iOS/macOS (cores do sistema acessíveis, modo claro/escuro, título grande, listas agrupadas, sheets que sobem de baixo, seletor segmentado, barra de abas flutuante de vidro, barra lateral no computador, toque que "afunda") a um app web React — com Tailwind (v3 ou v4) ou CSS puro. Use quando pedirem "cara de iPhone/Apple/iOS", "visual nativo", para tirar a "cara de feito por IA" de um app com uma direção concreta, ou para padronizar telas React num sistema de design limpo. Applies an iOS-inspired design system to React web apps (Tailwind or plain CSS).
license: MIT
---

# Visual iOS para apps React

Um sistema de design pronto, inspirado nos apps nativos do iPhone e do Mac, para aplicar em um projeto React **existente** sem reescrever a lógica. A diferença para skills de "polimento" genérico: aqui a direção visual já está decidida — o agente não inventa estilo, só aplica estas regras com disciplina.

> Inspirado na linguagem visual do iOS. Não é afiliado à Apple e não usa fontes, ícones ou marcas da Apple: a fonte é a do sistema do aparelho (com Inter como reserva) e os ícones são de biblioteca livre.

## Antes de mexer
1. **Descubra a stack:** procure `tailwind.config.*` (Tailwind v3), `@import "tailwindcss"` num CSS (Tailwind v4) ou nenhum dos dois (CSS puro / CSS Modules / styled-components). Use as referências certas:
   - Tailwind v4 → `references/tokens.css` + `references/tailwind-v4.css` + `references/componentes-tailwind.tsx`
   - Tailwind v3 → `references/tokens.css` + `references/tailwind-v3.md` + `references/componentes-tailwind.tsx`
   - Sem Tailwind → `references/tokens.css` + `references/componentes.css` + `references/componentes-css.tsx`
2. **Tire prints de antes** (celular ~390px e computador ~1440px) das telas principais. Sem print de antes não há como provar que melhorou.
3. **Liste as telas e os componentes repetidos** (cartão, botão, campo, lista, modal, menu). Você vai trocar componente por componente, não tela por tela.
4. **O app já tem sistema de design** (variáveis de cor próprias, classes como `app-card`, tema por outro atributo)? Leia `references/sistema-existente.md` antes de tudo: medir com grep, mapear tokens antigos para os novos mantendo apelidos, codemod, atributo de tema do app, cor da marca e prints logados.
5. Não altere regras de negócio, textos de conteúdo, rotas ou dados. Só aparência e comportamento visual. Se o app tiver testes, eles devem passar sem alteração — se um quebrar, corrija o visual, não o teste.

Os arquivos `.tsx` são componentes prontos (só React, sem outras dependências): copie os que precisar para a pasta de componentes do projeto e adapte os links ao roteador dele.

## Ordem de aplicação (não pule etapas)
1. **Tokens de cor e tema** — instale os tokens (claro + escuro + `data-theme`, ou o atributo de tema que o app já usa). Troque cores soltas no código (`#hex`, `bg-blue-500`, `text-gray-400`…) pelos tokens. Fundo da página `bg`, cartões `surface`.
2. **Tipografia** — fonte do sistema; título de página grande (34px no celular, 28px no computador, negrito, `letter-spacing` negativo); texto 15–17px; legendas 13px; números com `tabular-nums` e, nos números de destaque, a fonte arredondada.
3. **Superfícies** — cartões brancos (claro) / cinza-escuro (escuro) sobre fundo cinza, **cantos 22px**, sem borda e sem sombra. Agrupe conteúdo em cartões; não empilhe cartão dentro de cartão.
4. **Componentes** — na ordem: botões → campos → seletor segmentado → listas agrupadas → sheet (no lugar de modais) → título grande → navegação (barra de abas flutuante no celular, barra lateral de vidro no computador).
5. **Estados** — esqueleto de carregamento no lugar de spinner, estado vazio com uma frase, erro com texto claro perto do campo, toque com `press`.
6. **Nível 2 (opcional)** — só se a pessoa pedir "vidro de verdade"/Liquid Glass e o app for React 19 + Tailwind v4: troque até 3 elementos de destaque (barra de abas, seletor segmentado, um cartão sobre imagem) pelo Liquid Glass com refração. Siga `references/liquid-glass.md`; o vidro CSS continua sendo o padrão.
7. **Revisão** — rode o checklist (`references/checklist.md`), tire os prints de depois, compare lado a lado e mostre para a pessoa.

## Regras do estilo
- **Cores com função, não decoração.** Azul (ou a cor da marca, se o app tiver uma — ela entra no lugar do azul em `accent`/`accent-fill`, depois de conferir o contraste) só para ação/seleção. Números, títulos e ícones de cabeçalho ficam em `ink`; item selecionado na barra lateral pode ser cinza (`fill`) em vez de cor; verde = bom/positivo; laranja = atenção; vermelho = erro/negativo. Nada de gradiente, brilho, sombra colorida ou texto em gradiente.
- **Hierarquia por tamanho e peso**, não por cor. Texto secundário em `ink-2`/`muted`.
- **Espaçamento generoso e consistente:** 16px nas laterais no celular, 12–16px entre cartões, 16px dentro do cartão.
- **Cantos:** cartão 22px, sheet 34px (celular) / 24px (computador), campos 10–12px, botões e seletores totalmente arredondados (pílula).
- **Ícones:** traço simples (ex.: lucide-react), 16–22px, mesma espessura em todo o app. Ícone colorido só dentro de quadradinho colorido em listas de ajustes (estilo app Ajustes).
- **Botões:** principal = pílula azul cheia, texto branco; secundário = pílula azul clarinha (azul a 12%) com texto azul; destrutivo = texto vermelho. Um único botão principal por tela.
- **Modais viram sheets:** sobem de baixo no celular (com a barrinha para puxar, "Cancelar" à esquerda, título no meio, ação à direita) e viram janela centralizada no computador.
- **Navegação:** no celular, barra de abas flutuante de vidro com até 4–5 itens + botão redondo de ação ao lado; no computador, barra lateral de vidro à esquerda. **Uma navegação só para o app inteiro** (não um menu diferente por módulo). Mantenha filtros e período escolhidos ao trocar de aba.
- **Mais de 5 telas:** as 4 mais usadas ficam na barra de abas e a 5ª aba é "Mais", que abre um sheet com a lista agrupada das outras (com "OK" para fechar). Rótulos curtos na barra (1 palavra) — e o nome acessível do botão **precisa conter o texto visível** (WCAG 2.5.3): use `title` para o nome completo, não um `aria-label` diferente do que aparece.
- **Movimento discreto:** 150–350ms, curva `cubic-bezier(0.32,0.72,0,1)` para sheets; nada pulsando ou girando sem motivo.
- **Ações no cabeçalho:** no máximo 1 principal + 1 secundária visíveis; o resto vai para um menu "…". Ícone só onde ajuda a reconhecer (não em todo botão).
- **Textos:** frases curtas, sem emoji como rótulo, sem "✨ Novo", sem TUDO MAIÚSCULO com espaçamento largo.
- **Campos no celular com 16px** (menos que isso faz o iPhone dar zoom).

## Acessibilidade (obrigatório, já embutido nos tokens)
- As cores "puras" do iOS (#8e8e93, #007aff, #ff3b30) **não passam no contraste em texto pequeno**. Os tokens já usam versões acessíveis para texto; as puras ficam só para ícones/fundos decorativos.
- `accent` (texto azul) e `accent-fill` (fundo de botão) são tokens separados: no escuro, o texto azul é claro e o botão é mais escuro, para o branco por cima passar no contraste.
- Todo controle com nome acessível (`aria-label` em botão só com ícone, em barra de progresso, em região com rolagem lateral), foco visível, alvo de toque ≥ 44px.
- Rode `npx @axe-core/cli <url>` (ou axe pelo Playwright) no claro **e** no escuro antes de entregar — nas telas **logadas**, não só no login (receita em `references/sistema-existente.md`).
- Contraste também sobre `surface-2`/`fill` (campos, trilhos, seletor), não só sobre o fundo e o cartão: é onde `muted`, `accent` e as cores de estado costumam falhar.

## Anti-padrões ("cara de IA") — remova se encontrar
Gradiente roxo/azul, blobs brilhantes, glow, texto em gradiente, cartões com borda + sombra + fundo ao mesmo tempo, emojis em títulos, badges "Novo ✨", rótulos em maiúsculas espaçadas, ícones de estilos misturados, espaçamentos irregulares, vários botões primários competindo, spinners no lugar de esqueleto. Também:
- **Fonte mono ou serifada no app todo** ("estética terminal/editorial") — fonte do sistema; mono só para código.
- **Faixa colorida na lateral do cartão** (`border-l-4` colorido) e **fundo quadriculado/pontilhado**.
- **Borda fininha em todo cartão** — cartão sobre fundo cinza não precisa de borda.
- **Badge em tudo** ("ADMIN", "Beta", "Principal") e **números coloridos** sem motivo — badge só para estado que muda (pago, atrasado).
- **Cor de destaque espalhada** (título pequeno colorido acima de cada seção, ícones coloridos, item ativo cheio de cor) — a cor perde a função de "toque aqui".
- **Subtítulo longo e jargão em toda tela** ("Pulso operacional", "Fronteira pública") — isso é texto: aponte para a pessoa, não reescreva sem permissão.

## Entrega
Mostre para a pessoa: prints antes × depois (celular e computador, claro e escuro, telas logadas), a tabela de contagens do grep antes × depois, lista do que mudou e o resultado do axe. Diga também o que **não** foi possível conferir.
