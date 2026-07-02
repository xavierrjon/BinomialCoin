import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Brain, ArrowRight, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { QUIZ_QUESTIONS } from '@/constants/quizQuestions';
import { saveQuizResultIfBest, getBestQuizResult } from '@/services/quizStorage';
import { cn } from '@/utils/cn';

type AnswerState = { selected: number; correct: boolean } | null;

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<AnswerState>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[index];
  const progressPercent = ((index + (finished ? 1 : 0)) / total) * 100;

  const bestResult = useMemo(() => getBestQuizResult(), [finished]);

  function handleSelect(optionIndex: number) {
    if (answer) return; // já respondida
    const correct = optionIndex === question.correctIndex;
    setAnswer({ selected: optionIndex, correct });
    if (correct) setScore((s) => s + 1);
  }

  function handleNext() {
    if (index + 1 >= total) {
      const finalScore = score;
      setFinished(true);
      const best = saveQuizResultIfBest(finalScore, total);
      if (best.score === finalScore && best.date) {
        toast.success('Novo recorde salvo!', { icon: '🏆' });
      }
      return;
    }
    setIndex((i) => i + 1);
    setAnswer(null);
  }

  function handleRestart() {
    setIndex(0);
    setAnswer(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const percent = Math.round((score / total) * 100);
    return (
      <Container className="max-w-xl py-16 text-center lg:py-24">
        <Trophy className="mx-auto size-10 text-gold" />
        <h1 className="mt-4 text-2xl font-semibold text-navy dark:text-white lg:text-3xl">
          Quiz concluído!
        </h1>
        <p className="mt-2 text-navy/60 dark:text-graylight/70">
          Você acertou {score} de {total} perguntas ({percent}%).
        </p>

        <Card className="mt-8 text-left" hoverable={false}>
          <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-graylight dark:bg-navy-light">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.6 }}
              className="h-full rounded-full bg-bluemedium"
            />
          </div>
          {bestResult && (
            <p className="text-sm text-navy/60 dark:text-graylight/60">
              Melhor resultado salvo:{' '}
              <strong>
                {bestResult.score}/{bestResult.total}
              </strong>{' '}
              ({Math.round((bestResult.score / bestResult.total) * 100)}%)
            </p>
          )}
        </Card>

        <Button size="lg" className="mt-8" onClick={handleRestart}>
          <RotateCcw className="size-4" />
          Refazer o quiz
        </Button>
      </Container>
    );
  }

  return (
    <Container className="max-w-2xl py-12 lg:py-16">
      {/* Cabeçalho + progresso */}
      <div className="mb-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <Brain className="size-4 text-bluemedium" />
          <span className="text-xs font-semibold uppercase tracking-widest text-bluemedium">
            Quiz
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-navy dark:text-white lg:text-3xl">
          Teste seu conhecimento
        </h1>
      </div>

      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-navy/50 dark:text-graylight/50">
          <span>
            Pergunta {index + 1} de {total}
          </span>
          <span>{score} pontos</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-graylight dark:bg-navy-light">
          <motion.div
            className="h-full rounded-full bg-bluemedium"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Card da pergunta */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
        >
          <Card hoverable={false}>
            <CardTitle className="text-xl">{question.question}</CardTitle>

            <div className="mt-6 space-y-3">
              {question.options.map((option, i) => {
                const isSelected = answer?.selected === i;
                const isCorrectOption = i === question.correctIndex;
                const showFeedback = answer !== null;

                return (
                  <button
                    key={option}
                    onClick={() => handleSelect(i)}
                    disabled={showFeedback}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors',
                      'border-navy/10 text-navy/80 dark:border-white/10 dark:text-graylight/80',
                      !showFeedback && 'hover:border-bluemedium hover:bg-bluemedium-light dark:hover:bg-bluemedium/15',
                      showFeedback && isCorrectOption && 'border-green-500 bg-green-50 dark:bg-green-500/10',
                      showFeedback && isSelected && !isCorrectOption && 'border-red-400 bg-red-50 dark:bg-red-500/10',
                    )}
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-bluemedium">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showFeedback && isCorrectOption && (
                      <CheckCircle2 className="size-4 shrink-0 text-green-600" />
                    )}
                    {showFeedback && isSelected && !isCorrectOption && (
                      <XCircle className="size-4 shrink-0 text-red-500" />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {answer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 rounded-xl bg-graylight/60 p-4 text-sm text-navy/70 dark:bg-navy-dark dark:text-graylight/70">
                    <p className="mb-1 font-medium text-navy dark:text-white">
                      {answer.correct ? 'Correto!' : 'Não foi dessa vez.'}
                    </p>
                    {question.explanation}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 flex justify-end">
              <Button size="lg" onClick={handleNext} disabled={!answer}>
                {index + 1 >= total ? 'Ver resultado' : 'Próxima pergunta'}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </Container>
  );
}
