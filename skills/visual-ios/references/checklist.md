# Checklist de entrega

## Visual
- [ ] Nenhuma cor solta no código: tudo vem dos tokens (`bg`, `surface`, `ink`, `ink-2`, `muted`, `accent`, `accent-fill`, `good`, `warn`, `bad`, `fill`, `line`).
- [ ] Fundo da página `bg`; conteúdo em cartões `surface` com cantos de 22px, sem borda e sem sombra.
- [ ] Título grande no topo de cada tela (34px celular / 28px computador).
- [ ] Um único botão principal por tela; os demais são `tinted` ou texto.
- [ ] Modais viraram sheets.
- [ ] Navegação: barra de abas flutuante (celular, até 5 itens) + barra lateral (computador); item atual destacado e com `aria-current="page"`.
- [ ] Ícones do mesmo estilo e espessura; nada de emoji como rótulo.
- [ ] Sem gradientes, brilhos, texto em gradiente, maiúsculas espaçadas ou elementos pulsando.
- [ ] Números alinhados (`tabular-nums`); números de destaque na fonte arredondada.
- [ ] Carregamento com esqueleto; lista vazia com uma frase.
- [ ] Toque com resposta (`press`) em tudo que é clicável.

## Celular
- [ ] 16px de margem lateral; nada escondido atrás da barra de abas (espaço inferior de ~128px).
- [ ] Campos com 16px de fonte (sem zoom no iPhone).
- [ ] Alvos de toque com pelo menos 44px.
- [ ] Respeita a área segura (`env(safe-area-inset-*)`) e `viewport-fit=cover` no `<meta name="viewport">`.

## Modo escuro
- [ ] Testado com o aparelho no escuro **e** com `<html data-theme="dark">`.
- [ ] Botões usam `accent-fill` (não `accent`) como fundo.

## Acessibilidade
- [ ] `npx @axe-core/cli <url>` sem violações no claro e no escuro (ou axe via Playwright nas telas logadas).
- [ ] Foco visível navegando só com Tab; Esc fecha sheets.
- [ ] Botões só com ícone têm `aria-label`; barras de progresso e regiões com rolagem têm nome.
- [ ] `prefers-reduced-motion` respeitado.

## Prova
- [ ] Prints antes × depois: celular e computador, claro e escuro, das telas principais.
- [ ] Lista do que mudou e do que não foi possível conferir.
