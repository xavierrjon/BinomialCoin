const STORAGE_KEY = 'binomial-lab:quiz-best-score';

export interface QuizBestResult {
  score: number;
  total: number;
  date: string;
}

export function getBestQuizResult(): QuizBestResult | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as QuizBestResult;
  } catch {
    return null;
  }
}

export function saveQuizResultIfBest(score: number, total: number): QuizBestResult {
  const current = getBestQuizResult();
  const candidate: QuizBestResult = { score, total, date: new Date().toISOString() };

  if (!current || score / total > current.score / current.total) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate));
    return candidate;
  }
  return current;
}
