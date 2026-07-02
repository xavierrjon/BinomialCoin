export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'O que a Distribuição Binomial modela?',
    options: [
      'A probabilidade de exatamente k sucessos em n tentativas independentes',
      'A média de um conjunto de dados contínuos',
      'A chance de um evento nunca acontecer',
      'A distância entre dois valores extremos de uma amostra',
    ],
    correctIndex: 0,
    explanation:
      'A binomial conta sucessos em um número fixo de tentativas independentes, cada uma com a mesma probabilidade de sucesso.',
  },
  {
    id: 'q2',
    question: 'Qual é a fórmula correta da Distribuição Binomial?',
    options: [
      'P(X=k) = n × p × k',
      'P(X=k) = C(n,k) × p^k × (1-p)^(n-k)',
      'P(X=k) = n! / k',
      'P(X=k) = p^n / k!',
    ],
    correctIndex: 1,
    explanation:
      'A fórmula combina o coeficiente binomial (formas de escolher k sucessos) com a probabilidade de cada arranjo específico.',
  },
  {
    id: 'q3',
    question: 'O que representa o parâmetro "n" na distribuição binomial?',
    options: [
      'A probabilidade de sucesso',
      'O número de sucessos desejados',
      'O número total de tentativas',
      'O desvio padrão',
    ],
    correctIndex: 2,
    explanation: 'n é o número fixo de tentativas independentes do experimento.',
  },
  {
    id: 'q4',
    question: 'O que representa o parâmetro "p"?',
    options: [
      'A probabilidade de sucesso em cada tentativa',
      'O número de tentativas',
      'O número de sucessos observados',
      'A variância da distribuição',
    ],
    correctIndex: 0,
    explanation: 'p é a probabilidade de sucesso, constante em cada tentativa individual.',
  },
  {
    id: 'q5',
    question: 'Qual é a esperança (média) da distribuição binomial?',
    options: ['E[X] = n / p', 'E[X] = n + p', 'E[X] = n × p', 'E[X] = p / n'],
    correctIndex: 2,
    explanation: 'A esperança é simplesmente o número de tentativas multiplicado pela probabilidade de sucesso.',
  },
  {
    id: 'q6',
    question: 'Qual é a variância da distribuição binomial?',
    options: ['n × p', 'n × p × (1-p)', 'p × (1-p)', 'n / (1-p)'],
    correctIndex: 1,
    explanation: 'Var(X) = n × p × (1-p), sendo máxima quando p = 0,5.',
  },
  {
    id: 'q7',
    question: 'C(5,2) — o coeficiente binomial "5 escolhe 2" — é igual a:',
    options: ['5', '10', '20', '25'],
    correctIndex: 1,
    explanation: 'C(5,2) = 5! / (2! × 3!) = 120 / (2 × 6) = 10.',
  },
  {
    id: 'q8',
    question: 'Qual condição é necessária para usar a distribuição binomial?',
    options: [
      'As tentativas podem ser dependentes entre si',
      'Cada tentativa deve ter exatamente dois resultados possíveis',
      'p deve ser sempre igual a 0,5',
      'n deve ser maior que 100',
    ],
    correctIndex: 1,
    explanation:
      'Cada tentativa precisa ser um experimento de Bernoulli: apenas dois resultados possíveis, sucesso ou fracasso.',
  },
  {
    id: 'q9',
    question: 'Se n = 10 e p = 0,5, qual é a esperança E[X]?',
    options: ['2,5', '5', '7,5', '10'],
    correctIndex: 1,
    explanation: 'E[X] = n × p = 10 × 0,5 = 5.',
  },
  {
    id: 'q10',
    question: 'O que a Lei dos Grandes Números afirma, no contexto deste site?',
    options: [
      'A probabilidade teórica muda conforme simulamos mais vezes',
      'Quanto mais simulações, mais a frequência observada se aproxima da teoria',
      'n deve sempre ser maior que 1000',
      'A variância diminui com o aumento de p',
    ],
    correctIndex: 1,
    explanation:
      'Com mais repetições, o resultado observado (prática) converge para o valor previsto pela fórmula (teoria).',
  },
  {
    id: 'q11',
    question: 'Qual das situações abaixo NÃO deve ser modelada como binomial?',
    options: [
      'Lançar uma moeda 20 vezes e contar as caras',
      'Sortear 5 cartas de um baralho SEM reposição e contar os ases',
      'Testar 100 peças e contar quantas têm defeito (taxa de defeito constante)',
      'Perguntar a 50 pessoas se elas votariam em um candidato',
    ],
    correctIndex: 1,
    explanation:
      'Sem reposição, a probabilidade muda a cada sorteio — as tentativas deixam de ser independentes.',
  },
  {
    id: 'q12',
    question: 'Qual o desvio padrão de uma binomial com n = 16 e p = 0,25?',
    options: ['1', '1,73', '3', '4'],
    correctIndex: 1,
    explanation: 'σ = √(n·p·(1-p)) = √(16 × 0,25 × 0,75) = √3 ≈ 1,73.',
  },
  {
    id: 'q13',
    question: 'Em um teste A/B com 1000 visitantes e taxa de conversão esperada de 5%, qual é E[X]?',
    options: ['5', '50', '100', '500'],
    correctIndex: 1,
    explanation: 'E[X] = n × p = 1000 × 0,05 = 50 conversões esperadas.',
  },
  {
    id: 'q14',
    question: 'O que acontece com o formato da distribuição binomial quando n cresce muito, mantendo p fixo?',
    options: [
      'Ela se torna cada vez mais irregular',
      'Ela se aproxima do formato de uma curva normal (sino)',
      'Ela se transforma em uma linha reta',
      'Ela deixa de ter média definida',
    ],
    correctIndex: 1,
    explanation:
      'Para n grande, a binomial se aproxima de uma distribuição normal — um resultado conhecido como Teorema Central do Limite.',
  },
  {
    id: 'q15',
    question: 'Por que C(n,k) é igual a C(n, n-k)?',
    options: [
      'Porque escolher k sucessos é equivalente a escolher n-k fracassos',
      'Porque n e k sempre têm o mesmo valor',
      'Isso só é verdade quando p = 0,5',
      'Não é uma propriedade válida do coeficiente binomial',
    ],
    correctIndex: 0,
    explanation:
      'Escolher quais k tentativas são sucessos é o mesmo que escolher quais n-k tentativas são fracassos — daí a simetria.',
  },
];
