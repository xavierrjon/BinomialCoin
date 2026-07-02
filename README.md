<div align="center">

# 📖 Binomial Lab

**Aprenda Distribuição Binomial simulando, calculando e visualizando — não decorando fórmulas.**

</div>

---

## O que é

**Binomial Lab** é uma aplicação web educacional para estudar a **Distribuição
Binomial**: o modelo estatístico que responde à pergunta *"qual a
probabilidade de obter exatamente k sucessos em n tentativas independentes?"*

Em vez de apresentar só a fórmula, o Binomial Lab deixa você **ver o conceito
acontecer**: lançar moedas virtuais milhares de vezes, acompanhar cada etapa
de um cálculo, comparar teoria com prática lado a lado e testar o que
aprendeu em um quiz — tudo em uma interface limpa, com muito espaço em
branco e sem distrações.

É indicado para estudantes de estatística e probabilidade, professores que
querem um recurso visual em sala de aula, e qualquer pessoa curiosa sobre
como esse conceito aparece em controle de qualidade, testes A/B, genética e
pesquisas de opinião.

## Funcionalidades

| Página | O que você faz |
|---|---|
| 🏠 **Home** | Entende a definição do problema e vê a fórmula em destaque, com um exemplo já resolvido |
| 🎲 **Simulador** | Ajusta o número de tentativas (n), a probabilidade (p) e a quantidade de simulações, lança moedas virtuais e observa a distribuição de resultados se formar em tempo real |
| 📚 **Aprenda** | Percorre o conteúdo teórico em um formato de acordeão: Bernoulli, coeficiente binomial, a fórmula completa, esperança/variância, aplicações reais e perguntas frequentes |
| 🧮 **Calculadora** | Informa n, x e p e recebe a probabilidade P(X=x) com a **resolução passo a passo**, fórmula por fórmula |
| ⚖️ **Comparação** | Roda uma simulação e sobrepõe o resultado prático à curva teórica, comprovando visualmente a Lei dos Grandes Números |
| 🧠 **Quiz** | Responde 15 perguntas com feedback imediato, explicação de cada resposta e pontuação — o melhor resultado fica salvo no navegador |
| ℹ️ **Sobre** | Objetivo do projeto, arquitetura, stack utilizada e política de privacidade |

**Outros diferenciais:**
- 🌗 Modo claro/escuro, com preferência salva automaticamente
- 📱 Totalmente responsivo (funciona bem em celular, tablet e desktop)
- 🔒 Sem coleta de dados — tudo roda no seu navegador
- ✏️ Fórmulas renderizadas com KaTeX, gráficos animados com Recharts
- 🧪 Motor matemático (fatorial, combinação, distribuição, esperança,
  variância) implementado do zero e coberto por testes automatizados

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) 18 ou superior.

```bash
npm install
npm run dev
```

Acesse **http://localhost:5173** no navegador.

Outros comandos úteis:

```bash
npm run build     # gera a versão de produção
npm run preview   # visualiza o build de produção localmente
npm run test       # roda os testes do motor matemático
npm run lint       # checagem de qualidade de código
npm run format     # formata o código automaticamente
```

> **Problema comum no Linux:** se `npm run dev` reclamar de
> `ENOSPC: System limit for number of file watchers reached`, rode:
> ```bash
> echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
> ```

## Stack técnica

React 19 · TypeScript · Vite · Tailwind CSS · React Router · Framer Motion ·
Recharts · KaTeX · React Hot Toast · Vitest

## Privacidade

O Binomial Lab não envia dados a servidores externos. Sua preferência de
tema (claro/escuro) e seu melhor resultado no Quiz ficam salvos apenas no
`localStorage` do seu navegador, e podem ser apagados a qualquer momento
limpando os dados do site.

## Estrutura do projeto

```
src/
├── components/     # UI reutilizável, ilustrações, gráficos e componentes de matemática
├── pages/          # As 7 páginas da aplicação
├── hooks/          # useTheme, useCoinSimulation
├── contexts/       # ThemeContext (modo claro/escuro)
├── services/       # Persistência local (quiz)
├── utils/math/     # Motor matemático + testes unitários
├── constants/      # Rotas, tema, banco de perguntas do quiz
└── styles/         # Estilos globais
```
