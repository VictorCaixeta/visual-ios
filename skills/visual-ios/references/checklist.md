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
- [ ] Sem fonte mono/serifada no app todo, faixas coloridas laterais, fundo quadriculado, borda em todo cartão.
- [ ] Cor de destaque só em ação/seleção; números e títulos em `ink`; badges só para estados.
- [ ] Uma navegação para o app inteiro; com mais de 5 telas, aba "Mais" abrindo um sheet.
- [ ] Contagens do grep (`references/sistema-existente.md`) antes × depois, com as metas atingidas ou sobras explicadas.
- [ ] Números alinhados (`tabular-nums`); números de destaque na fonte arredondada.
- [ ] Carregamento com esqueleto; lista vazia com uma frase.
- [ ] Toque com resposta (`press`) em tudo que é clicável.

## Celular
- [ ] 16px de margem lateral; nada escondido atrás da barra de abas (espaço inferior de ~128px).
- [ ] Campos com 16px de fonte (sem zoom no iPhone).
- [ ] Alvos de toque com pelo menos 44px.
- [ ] Respeita a área segura (`env(safe-area-inset-*)`) e `viewport-fit=cover` no `<meta name="viewport">`.

## Modo escuro
- [ ] Testado com o aparelho no escuro **e** com `<html data-theme="dark">` (ou o atributo de tema do app).
- [ ] Botões usam `accent-fill` (não `accent`) como fundo.

## Acessibilidade
- [ ] `npx @axe-core/cli <url>` sem violações no claro e no escuro (ou axe via Playwright nas telas logadas).
- [ ] Foco visível navegando só com Tab; Esc fecha sheets.
- [ ] Nome acessível contém o texto visível (abas com rótulo curto: use `title`, não um `aria-label` diferente).
- [ ] Contraste de `accent`, `muted` e cores de estado conferido também sobre `surface-2`/`fill`, no claro e no escuro.
- [ ] Botões só com ícone têm `aria-label`; barras de progresso e regiões com rolagem têm nome.
- [ ] `prefers-reduced-motion` respeitado.

## Liquid Glass (só se aplicado — ver `liquid-glass.md`)
- [ ] No máximo 3 vidros WebGL visíveis ao mesmo tempo, só em elementos de destaque.
- [ ] Leitura conferida no olho com conteúdo "barulhento" passando por baixo, no claro e no escuro.
- [ ] Rolagem sem engasgo com CPU 4x mais lenta (DevTools).
- [ ] Arquivos de `components/liquid-glass/` intactos (instalados, não reescritos).

## Prova
- [ ] Prints antes × depois: celular e computador, claro e escuro, das telas principais **com o app logado**.
- [ ] Testes existentes (unitários e de ponta a ponta) passando sem alteração.
- [ ] Lista do que mudou e do que não foi possível conferir.
