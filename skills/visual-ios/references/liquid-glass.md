# Nível 2 (opcional): Liquid Glass de verdade

O vidro padrão desta skill é CSS (`.glass`: fundo translúcido + `backdrop-filter: blur`). Ele é leve, funciona em qualquer stack e é o que vale **por padrão**.

Para 2 ou 3 elementos de destaque, dá para trocar por vidro que **refrata** o que está atrás, como o Liquid Glass do iOS 26, com a biblioteca [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, desenhada em WebGL2). Use só quando as quatro condições abaixo forem verdadeiras.

## Quando usar
1. **Stack compatível:** React 19 + Tailwind CSS v4 + alias `@/` para a pasta de código. Se não for, fique no vidro CSS.
2. **A pessoa pediu** "vidro de verdade", "Liquid Glass", "igual iOS 26" ou aprovou a sugestão. Não aplique por conta própria.
3. **Há algo para o vidro distorcer** (conteúdo rolando por baixo, imagem, cor). Sobre fundo liso, ele parece o vidro CSS e só gasta bateria.
4. **A versão base desta skill já foi aplicada** (tokens, tipografia, componentes, navegação). O Liquid Glass é acabamento, não ponto de partida.

## Onde vale (no máximo 3 por tela)
| Elemento desta skill | Troque por | Por quê |
|---|---|---|
| Barra de abas flutuante (celular) | `GlassButtonGroup` com os itens das abas, ou o vidro do `GlassCard` como fundo da barra | É o vidro mais visível do app e fica sobre conteúdo rolando |
| Seletor segmentado | `GlassTabs` | A "lente" que desliza entre as opções é o efeito mais característico |
| Um cartão de destaque sobre imagem/cor (saldo, clima, tocando agora) | `GlassCard` (`live` se o fundo se move) | Cartão sobre fundo liso não precisa |
| Ação deliberada (pagar, enviar, apagar algo importante) | `GlassSlideToConfirm` | Evita toque acidental; devolva a promessa real do trabalho |
| Barra de ferramentas com 2–5 ações | `GlassButtonGroup` | Um corpo de vidro só, não um vidro por botão |

## Onde NÃO usar
- Listas agrupadas, formulários, tabelas e cartões com muito texto: legibilidade primeiro.
- Todos os botões da tela: cada componente usa a placa de vídeo, e o conjunto pesa em celular simples.
- Sheets e diálogos com conteúdo longo: o `GlassDialog` não rola; fique com o `Sheet` desta skill.
- Botão principal comum: continua a pílula `accent-fill` desta skill.

## Como instalar
1. Instale a skill do próprio autor e siga as regras dela: `npx skills add bilalgursen/liquid-glass`.
2. Regra de ouro (dela): **instale o arquivo original, nunca reescreva** o vidro. Comando por componente, com a versão do CLI travada como ela indica:
   ```bash
   npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/<item>.json   # ex.: tabs, card, button-group
   ```
3. Não edite nada em `components/liquid-glass/`. Personalize só por props, `className` e a variável `--glass-tint`.
4. Cores: no material `tinted`, use a classe de fundo da skill (`bg-accent-fill text-accent-ink`), não uma cor solta.
5. Vários componentes dependem de `@ui-sdk/core` e `@ui-sdk/react`, que estão em **beta**: mantenha as versões exatas que a instalação colocar.

## Conferência obrigatória (além do checklist)
- **Contraste sobre o vidro:** o axe não enxerga o que o vidro distorce. Tire prints com o conteúdo mais "barulhento" passando por baixo (imagem, lista colorida), no claro e no escuro, e confira a leitura no olho. Se ficar difícil de ler, aumente `--glass-tint` ou volte para o vidro CSS.
- **Performance no celular:** conte quantos vidros WebGL aparecem ao mesmo tempo (no máximo 3). Rode o app num perfil de celular médio (Chrome DevTools, CPU 4x mais lenta) e role a tela: se engasgar, corte vidros.
- **Sem WebGL e com animações reduzidas:** os componentes caem para um visual CSS simples e congelam o vidro. Confira um print com `prefers-reduced-motion: reduce` e não adicione fallback próprio.
- Na entrega, liste quais elementos receberam o Liquid Glass e por quê.
