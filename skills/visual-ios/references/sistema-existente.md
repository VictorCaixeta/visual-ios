# App que já tem um sistema de design

A maioria dos apps não está "crua": já tem variáveis de cor, classes próprias (`app-card`, `btn-x`), uma fonte escolhida e um jeito próprio de trocar o tema. Trocar tudo de uma vez quebra telas. Este é o caminho seguro.

## 1. Medir antes (o número que prova a melhora)
Antes de editar, conte os padrões que dão "cara de IA" e guarde os números. Rode de novo no fim e mostre os dois lado a lado.

```bash
# ajuste src/ e as extensões ao projeto
grep -rEo '\b(bg|text|border|ring|from|to)-(red|blue|green|amber|orange|emerald|indigo|purple|slate|gray|zinc|neutral|stone)-[0-9]{2,3}' src --include=*.tsx | wc -l   # cores soltas do Tailwind
grep -rEo '#[0-9a-fA-F]{3,8}\b' src --include=*.tsx | wc -l                     # hex fixo nos componentes
grep -rEo '\[var\(--[a-z0-9-]+\)\]' src --include=*.tsx | wc -l                # valores arbitrários com var()
grep -rEo '\buppercase\b' src --include=*.tsx | wc -l                          # maiúsculas
grep -rEo 'tracking-(wide|wider|widest|\[0\.[1-9])' src --include=*.tsx | wc -l # espaçamento largo
grep -rEo 'font-(mono|serif)|font-[a-z]*-mono' src --include=*.tsx | wc -l     # fonte mono/serifada
grep -rEo 'border-l-(2|4|\[)' src --include=*.tsx | wc -l                      # faixa colorida lateral
grep -rEo 'animate-(pulse|ping|bounce)' src --include=*.tsx | wc -l            # coisas pulsando
```

Metas para o "depois": `[var()]` → 0, maiúsculas → 0, tracking largo → 0, faixas laterais → 0, pulsando → 0. Cores soltas e hex: perto de zero, e cada sobra precisa de motivo (ex.: imitação de outra marca, como a prévia do WhatsApp). Fonte mono: só em código/identificadores, se houver.

## 2. Mapear os tokens antigos para os novos (sem quebrar nada)
1. Instale os tokens novos (`tokens.css`).
2. Liste as variáveis antigas (`grep -oE -- '--[a-z0-9-]+:' src/**/*.css | sort -u`) e decida o novo destino de cada uma.
3. **Mantenha os nomes antigos como apelidos** apontando para os novos: `--app-panel: var(--surface);`. Assim, o que você ainda não migrou continua funcionando com as cores novas.
4. Migre o código para as classes novas com um script de busca e troca (codemod), não à mão, arquivo por arquivo. Exemplo de tabela:

```js
// codemod.cjs — node codemod.cjs  (rode com o git limpo, para poder desfazer)
const fs = require('fs'), path = require('path');
const map = [
  [/\b(bg|text|border)-\[var\(--app-panel\)\]/g, '$1-surface'],
  [/\b(bg|text|border)-\[var\(--app-text\)\]/g, '$1-ink'],
  [/\btext-(slate|gray|zinc)-(400|500)\b/g, 'text-muted'],
  [/\s?\buppercase\b/g, ''],
  [/\s?\btracking-(wide|wider|widest)\b/g, ''],
];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(path.join(d, e.name)) : /\.(tsx|jsx)$/.test(e.name) ? [path.join(d, e.name)] : []);
for (const f of walk('src')) {
  const a = fs.readFileSync(f, 'utf8'); let b = a;
  for (const [re, to] of map) b = b.replace(re, to);
  if (a !== b) fs.writeFileSync(f, b);
}
```

Cuidado com finais de linha CRLF (Windows): em trocas que atravessam linhas, use `\r?\n` na regex.

5. Depois da troca: rode tipos, lint, testes e build. Classe sumida que era usada como seletor em teste → corrija o visual, não o teste.

## 3. O atributo do tema é o do app
Os tokens usam `data-theme`, mas se o app já troca o tema com outro atributo (`data-color-scheme`, `class="dark"`, `data-mode`), **use o do app** — não reescreva o mecanismo de tema. Troque nos seletores do `tokens.css` e no `@custom-variant dark` do Tailwind v4:

```css
@custom-variant dark (&:where([data-color-scheme="dark"], [data-color-scheme="dark"] *));
:root[data-color-scheme="dark"] { /* tokens escuros */ }
```

Atualize também a `<meta name="theme-color">` (claro `#f2f2f7`, escuro `#000000`) se o app a muda junto com o tema.

## 4. Cor da marca no lugar do azul
Se o app tem uma cor de marca (cobre, verde, roxo…), ela substitui o azul em `accent`/`accent-fill` — mas continua sendo **só** cor de ação/seleção. Antes de aceitar a cor, confira o contraste (mínimo 4,5:1 para texto pequeno):

| Combinação | Onde aparece |
|---|---|
| `accent` sobre `bg`, `surface` **e** `surface-2`/`fill` | links, botões de texto, item selecionado |
| `accent-ink` (branco) sobre `accent-fill` | botão principal |
| `accent` sobre `accent` a 10–12% (`btn-tinted`) | botão secundário |
| o mesmo no modo escuro | `accent` costuma precisar de um tom bem mais claro; `accent-fill` pode continuar escuro |

Cores de marca quentes (laranja, cobre) costumam precisar escurecer bastante no claro (ex.: `#a0400a`) e clarear no escuro (ex.: `#ff9f5a`). Faça o mesmo teste com `muted`, `good`, `warn` e `bad` sobre `surface-2` — é onde eles costumam falhar.

## 5. Prints com o app logado (obrigatório)
Print só da tela de login não prova nada. Use Playwright com uma sessão salva:

```ts
// login uma vez e salve a sessão (Firebase guarda o login no IndexedDB, por isso indexedDB: true)
await page.context().storageState({ path: '.auth/sessao.json', indexedDB: true });

// playwright.capturas.config.ts
use: { storageState: '.auth/sessao.json' },
projects: [
  { name: 'celular', use: { viewport: { width: 390, height: 844 } } },
  { name: 'computador', use: { viewport: { width: 1440, height: 900 } } },
],

// em cada tela: claro e escuro (use o atributo de tema do app)
await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), 'dark');
await page.screenshot({ path: `prints/depois/${tela}-390-escuro.png`, fullPage: true });
```

Rode o axe na mesma passada, tela por tela, claro e escuro (`@axe-core/playwright` com as tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`). Não salve a sessão nem os prints dentro do repositório (use `.git/info/exclude` ou uma pasta fora dele). Se o app tiver testes de ponta a ponta, eles precisam continuar passando sem alteração.
