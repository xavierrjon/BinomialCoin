# Binomial Lab

Um laboratório interativo para aprender, visualizar e simular a **Distribuição Binomial** — construído para transmitir facilidade de aprendizagem, não complexidade.

> ⚠️ Projeto em desenvolvimento por fases. Esta é a **Fase 1 — Estrutura Base**: apenas a fundação do projeto (arquitetura, tema, componentes reutilizáveis e rotas). Nenhuma funcionalidade matemática foi implementada ainda.

## Stack

- **React 19** + **TypeScript**
- **Vite** — build tool
- **Tailwind CSS** — estilização utilitária
- **React Router** — navegação
- **Framer Motion** — animações
- **Lucide React** — ícones
- **React Hot Toast** — notificações
- **ESLint** + **Prettier** — qualidade e padronização de código

## Como rodar

```bash
npm install
npm run dev
```

A aplicação abrirá em `http://localhost:5173`.

Outros comandos:

```bash
npm run build     # build de produção
npm run preview   # preview do build
npm run lint       # checagem de lint
npm run format     # formatação com Prettier
```

## Estrutura de pastas

```
src/
├── components/
│   ├── layout/     # Navbar, Footer, Layout, PagePlaceholder
│   └── ui/         # Button, Card, Container, Section, Input, Slider, Tooltip, Modal, Loading
├── pages/          # Páginas da aplicação (uma por rota)
├── hooks/          # Hooks customizados (ex.: useTheme)
├── contexts/       # Contextos React (ex.: ThemeContext)
├── services/       # Serviços e lógica de domínio (fases futuras)
├── utils/          # Funções utilitárias (ex.: cn)
├── types/          # Tipos TypeScript globais
├── constants/       # Rotas, tema e constantes da aplicação
├── assets/         # Imagens e ilustrações
└── styles/         # Estilos globais (globals.css)
```

## Identidade visual

| Token         | Cor       | Uso                                  |
|---------------|-----------|---------------------------------------|
| `white`       | `#FFFFFF` | Fundos claros                        |
| `graylight`   | `#F4F6F9` | Fundos secundários / seções alternadas |
| `navy`        | `#0B1E3D` | Cor primária, textos, dark mode bg   |
| `bluedark`    | `#14345C` | Elementos secundários                |
| `bluemedium`  | `#2E6FE0` | Accent, botões primários, links      |

Tipografia: **Space Grotesk** (display), **Inter** (corpo de texto), **IBM Plex Mono** (dados/fórmulas).

Dark mode disponível via classe `.dark` na tag `<html>`, alternável pelo botão no canto superior direito da navbar (persistido em `localStorage`).

## Rotas

| Rota            | Página       |
|------------------|--------------|
| `/`              | Home         |
| `/simulador`     | Simulador    |
| `/aprenda`       | Aprenda      |
| `/calculadora`   | Calculadora  |
| `/comparacao`    | Comparação   |
| `/quiz`          | Quiz         |
| `/sobre`         | Sobre        |

Todas as páginas estão como placeholders nesta fase, apenas para validar a navegação.

## Roadmap de fases

1. ✅ Estrutura base do projeto
2. Interface completa (todas as páginas, sem lógica)
3. Página Home completa
4. Simulador (lançamentos de moedas)
5. Matemática (distribuição binomial, do zero)
6. Gráficos (Recharts)
7. Aprenda + Calculadora
8. Quiz
9. Página Sobre + refinamentos (dark mode, toasts, UX)
10. Revisão geral e entrega final
