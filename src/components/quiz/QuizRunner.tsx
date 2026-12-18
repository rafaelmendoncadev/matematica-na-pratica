'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Play,
  X,
  XCircle,
} from 'lucide-react';
import { DiagramRenderer } from '@/components/diagrams/DiagramRenderer';
import { MathBlock, MathText } from '@/components/MathText';
import { ModuleGlyph } from '@/components/ModuleGlyph';
import { QuizResult } from '@/components/quiz/QuizResult';
import { TEMPLATES_BY_MODULE } from '@/data/quiz';
import { difficultyLabel, formatDuration } from '@/lib/format';
import { MODULES, MODULES_MAP } from '@/lib/modules-meta';
import { generateQuiz } from '@/lib/quiz-engine';
import {
  loadStudyState,
  recordSeenQuestions,
  saveQuizAttempt,
} from '@/lib/storage';
import type {
  ModuleId,
  QuizAnswerRecord,
  QuizAttempt,
  QuizQuestion,
} from '@/types/math';

type QuizPhase = 'intro' | 'active' | 'result';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const emptySubscribe = () => () => {};

function buildAttempt(
  questions: QuizQuestion[],
  answers: QuizAnswerRecord[],
  durationSeconds: number,
): QuizAttempt {
  const byModule: Record<ModuleId, { correct: number; total: number }> = {
    trigonometria: { correct: 0, total: 0 },
    combinatoria: { correct: 0, total: 0 },
    probabilidade: { correct: 0, total: 0 },
    'geometria-espacial': { correct: 0, total: 0 },
    estatistica: { correct: 0, total: 0 },
  };

  const missedMap = new Map<
    string,
    { moduleId: ModuleId; topicSlug: string; topicTitle: string; count: number }
  >();

  let correctCount = 0;

  for (const ans of answers) {
    byModule[ans.moduleId].total += 1;
    if (ans.isCorrect) {
      correctCount += 1;
      byModule[ans.moduleId].correct += 1;
    } else {
      const key = `${ans.moduleId}:${ans.topicSlug}`;
      const existing = missedMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        missedMap.set(key, {
          moduleId: ans.moduleId,
          topicSlug: ans.topicSlug,
          topicTitle: ans.topicTitle,
          count: 1,
        });
      }
    }
  }

  const total = questions.length > 0 ? questions.length : 10;
  const wrongCount = Math.max(0, total - correctCount);
  const score = Math.round((correctCount / total) * 10 * 10) / 10;
  const percentage = Math.round((correctCount / total) * 100);
  const missedTopics = Array.from(missedMap.values()).sort(
    (a, b) => b.count - a.count,
  );

  return {
    id: `quiz-${Date.now()}`,
    completedAt: new Date().toISOString(),
    durationSeconds,
    correctCount,
    wrongCount,
    score,
    percentage,
    byModule,
    missedTopics,
    answers,
  };
}

export function QuizRunner() {
  const searchParams = useSearchParams();
  const autoStartParam = searchParams.get('novo') === '1';

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<0 | 1 | 2 | 3 | null>(null);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [completedAttempt, setCompletedAttempt] = useState<QuizAttempt | null>(null);
  const [generationError, setGenerationError] = useState<string | null>(null);

  const autoStartedRef = useRef(false);

  const startNewQuiz = useCallback(
    (overrideSeenSignatures?: string[], overrideSeenTemplateIds?: string[]) => {
      try {
        const state = loadStudyState();
        const sigs = overrideSeenSignatures ?? state.seenSignatures;
        const tplIds = overrideSeenTemplateIds ?? state.seenTemplateIds;
        const generated = generateQuiz(TEMPLATES_BY_MODULE, sigs, tplIds);

        setGenerationError(null);
        setQuestions(generated);
        setCurrentIndex(0);
        setSelectedIndex(null);
        setAnswers([]);
        setElapsedSeconds(0);
        setFeedbackVisible(false);
        setCompletedAttempt(null);
        setPhase('active');
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Não foi possível gerar o quiz no momento.';
        setGenerationError(message);
        setPhase('intro');
      }
    },
    [],
  );

  useEffect(() => {
    if (!autoStartParam) {
      autoStartedRef.current = false;
      return;
    }
    if (autoStartedRef.current) return;
    const rafId = window.requestAnimationFrame(() => {
      if (autoStartedRef.current) return;
      autoStartedRef.current = true;
      const state = loadStudyState();
      startNewQuiz(state.seenSignatures, state.seenTemplateIds);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [autoStartParam, startNewQuiz]);

  useEffect(() => {
    if (phase !== 'active') return;
    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [phase]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const rafId = window.requestAnimationFrame(() => {
      setFeedbackVisible(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [selectedIndex]);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedIndex !== null;

  const handleSelectOption = (optionIndex: 0 | 1 | 2 | 3) => {
    if (!currentQuestion || selectedIndex !== null) return;

    setSelectedIndex(optionIndex);
    const record: QuizAnswerRecord = {
      questionId: currentQuestion.id,
      moduleId: currentQuestion.moduleId,
      topicSlug: currentQuestion.topicSlug,
      topicTitle: currentQuestion.topicTitle,
      selectedIndex: optionIndex,
      correctIndex: currentQuestion.correctIndex,
      isCorrect: optionIndex === currentQuestion.correctIndex,
      statement: currentQuestion.statement,
    };
    setAnswers((prev) => [...prev, record]);
  };

  const handleNextQuestion = () => {
    if (!currentQuestion || selectedIndex === null) return;

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setFeedbackVisible(false);
      return;
    }

    const attempt = buildAttempt(questions, answers, elapsedSeconds);
    saveQuizAttempt(attempt);
    recordSeenQuestions(
      questions.map((q) => q.signature),
      questions.map((q) => q.templateId),
    );
    setCompletedAttempt(attempt);
    setPhase('result');
  };

  if (phase === 'result' && completedAttempt) {
    return (
      <QuizResult
        attempt={completedAttempt}
        onRetake={() => startNewQuiz()}
      />
    );
  }

  if (phase === 'active' && currentQuestion) {
    const moduleMeta = MODULES_MAP[currentQuestion.moduleId];
    const progressPercent =
      ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;
    const isCorrect = selectedIndex === currentQuestion.correctIndex;
    const isLastQuestion = currentIndex === questions.length - 1;

    return (
      <section className="space-y-5" aria-label="Quiz em andamento">
        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-heading text-base font-semibold text-[#0F172A] tabular-nums">
              Questão {currentIndex + 1} de {questions.length}
            </p>
            <div className="flex items-center gap-2 text-base font-medium text-[#0F172A] tabular-nums">
              <Clock className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              <span aria-label="Tempo decorrido">
                {formatDuration(elapsedSeconds)}
              </span>
            </div>
          </div>

          <div
            className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EDF2F7]"
            role="progressbar"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progresso do quiz: ${Math.round(progressPercent)}%`}
          >
            <div
              className="h-full rounded-full bg-[#1D4ED8] transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-[#475569]">
            {moduleMeta.title} · {currentQuestion.topicTitle} · Nível{' '}
            {difficultyLabel(currentQuestion.difficulty).toLowerCase()}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5 sm:p-8">
          <div className="text-base leading-relaxed text-[#0F172A]">
            <MathText text={currentQuestion.statement} />
          </div>

          {currentQuestion.diagram && (
            <div className="mt-5 rounded-lg bg-[#F6F8FB] p-4">
              <DiagramRenderer diagram={currentQuestion.diagram} />
            </div>
          )}
        </div>

        <div
          className="space-y-3"
          role="radiogroup"
          aria-label="Alternativas da questão"
        >
          {currentQuestion.options.map((optionText, idx) => {
            const optionIdx = idx as 0 | 1 | 2 | 3;
            const isSelected = selectedIndex === optionIdx;
            const isRightOption = currentQuestion.correctIndex === optionIdx;

            let containerClass =
              'border-[#D8E1EC] bg-white hover:border-[#1D4ED8] hover:bg-[#EDF2F7]/60';
            let letterClass = 'bg-[#EDF2F7] text-[#0F172A]';

            if (isAnswered) {
              if (isRightOption) {
                containerClass = 'border-[#047857] bg-[#ECFDF5]';
                letterClass = 'bg-[#047857] text-white';
              } else if (isSelected) {
                containerClass = 'border-[#BE123C] bg-[#FFF1F2]';
                letterClass = 'bg-[#BE123C] text-white';
              } else {
                containerClass = 'border-[#D8E1EC] bg-white opacity-65';
                letterClass = 'bg-[#EDF2F7] text-[#475569]';
              }
            }

            return (
              <button
                key={OPTION_LETTERS[optionIdx]}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isAnswered}
                onClick={() => handleSelectOption(optionIdx)}
                className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-[background-color,border-color,opacity] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:cursor-default ${containerClass}`}
              >
                <span className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm font-semibold tabular-nums transition-[background-color,color] duration-150 ${letterClass}`}
                  >
                    {OPTION_LETTERS[optionIdx]}
                  </span>
                  <span className="text-base leading-relaxed text-[#0F172A]">
                    <MathText text={optionText} />
                  </span>
                </span>

                {isAnswered && isRightOption && (
                  <Check
                    className="h-5 w-5 shrink-0 text-[#047857]"
                    aria-hidden="true"
                  />
                )}
                {isAnswered && isSelected && !isRightOption && (
                  <X
                    className="h-5 w-5 shrink-0 text-[#BE123C]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && selectedIndex !== null && (
          <div
            aria-live="polite"
            className={`rounded-xl border p-5 sm:p-6 transition-[opacity,transform] duration-200 ease-out ${
              feedbackVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-1 opacity-0'
            } ${
              isCorrect
                ? 'border-[#A7F3D0] bg-[#ECFDF5]'
                : 'border-[#FECDD3] bg-[#FFF1F2]'
            }`}
          >
            {isCorrect ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#047857]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="font-heading text-base font-semibold">
                    Resposta correta
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-[#0F172A]">
                  <MathText text={currentQuestion.shortExplanation} />
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-[#BE123C]">
                  <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="font-heading text-base font-semibold">
                    Resposta incorreta
                  </h2>
                </div>

                <div className="divide-y divide-[#FECDD3]">
                  <div className="pb-4">
                    <h3 className="text-base font-semibold text-[#0F172A]">
                      Por que sua resposta estava incorreta
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#0F172A]">
                      <MathText
                        text={
                          currentQuestion.wrongOptionExplanations[selectedIndex]
                        }
                      />
                    </p>
                  </div>

                  {currentQuestion.formula && (
                    <div className="py-4">
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        Fórmula utilizada
                      </h3>
                      {currentQuestion.formula.label && (
                        <p className="mt-1 text-sm text-[#475569]">
                          {currentQuestion.formula.label}
                        </p>
                      )}
                      <div className="mt-2 rounded-lg bg-white/80 px-4 py-2 text-[#0F172A]">
                        <MathBlock latex={currentQuestion.formula.latex} />
                      </div>
                    </div>
                  )}

                  <div className="py-4">
                    <h3 className="text-base font-semibold text-[#0F172A]">
                      Resolução correta passo a passo
                    </h3>
                    <ol className="mt-2 list-decimal space-y-2 pl-5 text-base leading-relaxed text-[#0F172A]">
                      {currentQuestion.fullSteps.map((step, stepIdx) => (
                        <li key={stepIdx}>
                          <MathText text={step} />
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="pt-4">
                    <h3 className="text-base font-semibold text-[#0F172A]">
                      Dica para questões semelhantes
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#0F172A]">
                      <MathText text={currentQuestion.tip} />
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-end pt-1">
          <button
            type="button"
            disabled={!isAnswered}
            onClick={handleNextQuestion}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-medium transition-[background-color,color,opacity] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
              isAnswered
                ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                : 'cursor-not-allowed bg-[#EDF2F7] text-[#475569]'
            }`}
          >
            {isLastQuestion ? 'Finalizar e ver resultado' : 'Próxima questão'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      className="rounded-xl border border-[#D8E1EC] bg-white p-6 sm:p-8"
      aria-labelledby="quiz-intro-heading"
    >
      <h1
        id="quiz-intro-heading"
        className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]"
      >
        Simulado de Matemática
      </h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#475569]">
        Cada quiz gera 10 questões inéditas com parâmetros sorteados na hora,
        garantindo 2 questões de cada um dos 5 módulos da prova.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-[#F6F8FB] p-4">
          <p className="text-base font-semibold text-[#0F172A]">
            10 questões equilibradas
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#475569]">
            2 questões por módulo cobrindo os 5 blocos de conteúdo da recuperação.
          </p>
        </div>
        <div className="rounded-lg bg-[#F6F8FB] p-4">
          <p className="text-base font-semibold text-[#0F172A]">
            Correção imediata
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#475569]">
            Veja na hora se acertou e, em caso de erro, receba fórmula, passo a passo e dica.
          </p>
        </div>
        <div className="rounded-lg bg-[#F6F8FB] p-4">
          <p className="text-base font-semibold text-[#0F172A]">
            Questões inéditas
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#475569]">
            O gerador evita repetir modelos e valores recentes que você já respondeu.
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-[#D8E1EC] pt-6">
        <h2 className="text-base font-semibold text-[#0F172A]">
          Distribuição dos módulos neste quiz
        </h2>
        <ul className="mt-3 divide-y divide-[#D8E1EC]">
          {MODULES.map((mod) => (
            <li
              key={mod.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <span className="flex items-center gap-2.5 text-base text-[#0F172A]">
                <span style={{ color: mod.accent }} className="shrink-0">
                  <ModuleGlyph moduleId={mod.id} className="h-5 w-5" />
                </span>
                {mod.title}
              </span>
              <span className="text-sm text-[#475569] tabular-nums">
                2 questões
              </span>
            </li>
          ))}
        </ul>
      </div>

      {generationError && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-[#FECDD3] bg-[#FFF1F2] p-4 text-base text-[#BE123C]"
        >
          {generationError}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={!hydrated}
          onClick={() => startNewQuiz()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-base font-medium text-white transition-[background-color,opacity] duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:opacity-60"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Gerar novo quiz
        </button>
      </div>
    </section>
  );
}
