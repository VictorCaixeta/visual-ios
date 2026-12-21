# visual-ios

Skill para agentes de IA (Claude Code, Codex, Cursor…) que aplica um **visual inspirado no iOS/macOS** a um app web React, com Tailwind (v3 ou v4) ou CSS puro.

Em vez de "deixar bonito" de um jeito genérico, ela traz uma direção visual já decidida e testada: cores do sistema em versão acessível, modo claro e escuro, título grande, cartões arredondados, listas agrupadas, sheets que sobem de baixo, seletor segmentado, barra de abas flutuante de vidro no celular e barra lateral no computador.

![Exemplo no celular: claro (Tailwind), escuro (Tailwind) e claro (CSS puro)](docs/exemplo-celular.webp)

![Exemplo no computador](docs/exemplo-computador.webp)

## Como usar

**1. Instalar no projeto** (escolha um):

```bash
# com o CLI de skills (funciona em Claude Code, Codex, Cursor e outros)
npx skills add VictorCaixeta/visual-ios

# ou manualmente: copie a pasta skills/visual-ios para .claude/skills/ do seu projeto
```

**2. Pedir para o agente aplicar:**

```text
Use a skill visual-ios para aplicar o visual iOS neste projeto. Comece pelos tokens de cor,
depois tipografia, componentes e navegação. Tire prints de antes e depois (celular e computador,
claro e escuro) e rode a auditoria de acessibilidade no fim.
```

O agente descobre sozinho se o projeto usa Tailwind v4, v3 ou CSS puro e usa os arquivos certos. Ele não mexe em regras de negócio, textos de conteúdo nem dados: só na aparência.

## O que vem na skill

| Arquivo | Para quê |
|---|---|
| `SKILL.md` | Regras do estilo, ordem de aplicação, anti-padrões ("cara de IA") e entrega |
| `references/tokens.css` | Cores claro/escuro (com `data-theme`), fontes e base — CSS puro, serve para qualquer stack |
| `references/tailwind-v4.css` | Integração com Tailwind v4 (`@theme`, `press`, `glass`, botões, campo) |
| `references/tailwind-v3.md` | Integração com Tailwind v3 (`tailwind.config.js`) |
| `references/liquid-glass.md` | **Opcional:** quando e onde trocar o vidro CSS pelo Liquid Glass de verdade (refração em WebGL, [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)), com limites de uso, contraste e performance |
| `references/componentes.css` | Componentes em CSS puro (prefixo `ios-`) |
| `references/componentes-tailwind.tsx` | Componentes React + Tailwind prontos para copiar |
| `references/componentes-css.tsx` | Os mesmos componentes em React + CSS puro |
| `references/sistema-existente.md` | App que já tem cores/classes próprias: medir com grep, mapear tokens, codemod, cor da marca, prints logados |
| `references/checklist.md` | Conferência final: visual, celular, modo escuro, acessibilidade, prints |

Componentes: `Card`, `BigNumber`, `LargeTitle`, `Button`, `IconButton`, `Field`, `Segmented`, `GroupedList`, `Badge`, `ProgressBar`, `Skeleton`, `EmptyState`, `Sheet` e `AppShell` (barra lateral + barra de abas). Só React, sem outras dependências.

## Testado
- Os dois arquivos de componentes compilam com TypeScript estrito.
- Tela de exemplo (`exemplo/demo.tsx`) auditada com **axe-core (WCAG 2.2 AA): zero violações** nas versões Tailwind e CSS puro, no claro e no escuro, no celular e no computador.
- As cores "puras" do iOS (#8e8e93, #007aff, #ff3b30) não passam no contraste em texto pequeno; os tokens usam versões acessíveis para texto e separam o azul de texto (`accent`) do azul de botão (`accent-fill`).

## Observações
- Inspirado na linguagem visual do iOS. **Não é afiliado à Apple** e não inclui fontes, ícones ou marcas da Apple: usa a fonte do sistema do aparelho (Inter como reserva) e ícones de biblioteca livre (ex.: lucide-react).
- Nasceu de um app real (React + Next.js + Tailwind v4) e foi generalizado para qualquer projeto React.

Licença MIT.
