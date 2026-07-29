# L&M Diger Consultoria — Apresentação Digital

Aplicação React desenvolvida para substituir o PowerPoint institucional da
L&M Diger Consultoria por uma experiência de apresentação digital, no
estilo Apple Keynote: navegação por scroll, teclado (← → ↑ ↓) e botões,
com transições suaves entre seções.

Conteúdo, sequência e proposta comercial preservados do PPT original
("L&M Diger Consultoria - Portfólio Estratégico"). Design, arquitetura e
padrões de interação inspirados no portfólio pessoal de Manoel Diger.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS 3 (design tokens em HSL, mesma abordagem do portfólio de referência)
- Framer Motion (transições e contadores animados)
- lucide-react (ícones)

## Rodando localmente

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # build de produção em /dist
npm run preview   # servir o build de produção localmente
```

## Navegação da apresentação

- **Scroll** (mouse/trackpad/touch): avança e volta slides com snap automático.
- **Teclado**: `→` `↓` `PageDown` avançam; `←` `↑` `PageUp` voltam.
- **Dots laterais** (canto direito, telas ≥ 1024px): pulam direto para qualquer slide.
- **Setas flutuantes** (rodapé): avançam/voltam um slide por vez.

## Estrutura do projeto

```
src/
├── components/
│   ├── ui/            # primitives (button, card, badge) no padrão shadcn
│   ├── presentation/   # motor da apresentação (shell, dots, setas, wrapper de slide)
│   ├── slides/         # um arquivo por seção/slide (01 a 13)
│   └── shared/         # peças reutilizadas entre slides (eyebrow, stat animado, ícone, perfil)
├── hooks/
│   └── useSlideNavigation.ts   # estado do slide ativo, teclado, scroll, navegação programática
├── data/
│   └── slidesContent.ts        # todo o texto e dados da apresentação, centralizados
└── index.css                   # design tokens (cores, gradientes, sombras)
```

## Editar conteúdo

Todo o texto da apresentação (títulos, parágrafos, itens de lista, projetos
reais, dados de contato) fica em `src/data/slidesContent.ts`. Para revisar
copy sem tocar em JSX, edite apenas esse arquivo.

## Fotos dos sócios

Os slides de perfil usam um avatar placeholder estilizado (sem depender de
fotos de banco de imagens de terceiros, como no PPT original). Para usar
fotos reais, adicione os arquivos em `public/images/` e ajuste
`partners.lisley.photo` / `partners.manoel.photo` em `slidesContent.ts`,
substituindo o ícone em `ProfileLayout.tsx` por uma tag `<img>`.

## Design system

- **Base:** fundo escuro premium (navy), tipografia Space Grotesk (títulos) + Inter (corpo).
- **Acento "tech"** (azul→roxo): frente de dados, logística e BI — herdado do portfólio de referência.
- **Acento "finance"** (esmeralda→dourado): frente de controladoria e gestão financeira.
- As duas cores só se encontram visualmente no slide "A Força da Integração",
  reforçando o conceito central da consultoria: duas especialidades, uma só estratégia.
