'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Play,
  Trash2,
  XCircle,
} from 'lucide-react';
import { MathText } from '@/components/MathText';
import { PerformanceCharts } from '@/components/performance/PerformanceCharts';
import {
  formatDateTime,
  formatDuration,
  formatScore,
} from '@/lib/format';
import { MODULES_MAP, TOTAL_TOPICS } from '@/lib/modules-meta';
import { clearStudyHistory, loadStudyState } from '@/lib/storage';
import type { ModuleId, QuizAttempt, StudyState } from '@/types/math';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface TopicErrorSummary {
  moduleId: ModuleId;
  topicSlug: string;
  topicTitle: string;
  errors: number;
  total: number;
}

function computeTopicErrors(attempts: QuizAttempt[]): TopicErrorSummary[] {
  const map = new Map<string, TopicErrorSummary>();

  for (const attempt of attempts) {
    if (Array.isArray(attempt.answers) && attempt.answers.length > 0) {
      for (const ans of attempt.answers) {
        const key = `${ans.moduleId}:${ans.topicSlug}`;
        const existing = map.get(key) ?? {
          moduleId: ans.moduleId,
          topicSlug: ans.topicSlug,
          topicTitle: ans.topicTitle,
          errors: 0,
          total: 0,
        };
        existing.total += 1;
        if (!ans.isCorrect) {
          existing.errors += 1;
        }
        map.set(key, existing);
      }
    } else if (Array.isArray(attempt.missedTopics)) {
      for (const missed of attempt.missedTopics) {
        const key = `${missed.moduleId}:${missed.topicSlug}`;
        const existing = map.get(key) ?? {
          moduleId: missed.moduleId,
          topicSlug: missed.topicSlug,
          topicTitle: missed.topicTitle,
          errors: 0,
          total: 0,
        };
        existing.errors += missed.count;
        existing.total += missed.count;
        map.set(key, existing);
      }
    }
  }

  return Array.from(map.values())
    .filter((item) => item.errors > 0)
    .sort((a, b) => {
      if (b.errors !== a.errors) return b.errors - a.errors;
      const rateA = a.total > 0 ? a.errors / a.total : 0;
      const rateB = b.total > 0 ? b.errors / b.total : 0;
      return rateB - rateA;
    });
}

const EMPTY_STUDY_STATE: StudyState = {
  studiedTopics: [],
  attempts: [],
  seenSignatures: [],
  seenTemplateIds: [],
};

const emptySubscribe = () => () => {};

export default function DesempenhoPage() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const loadedState = useMemo(
    () => (hydrated ? loadStudyState() : EMPTY_STUDY_STATE),
    [hydrated],
  );
  const [overrideState, setOverrideState] = useState<StudyState | null>(null);
  const studyState = overrideState ?? loadedState;
  const [expandedAttemptIds, setExpandedAttemptIds] = useState<
    Record<string, boolean>
  >({});
  const [confirmingClear, setConfirmingClear] = useState(false);

  const toggleAttempt = (id: string) => {
    setExpandedAttemptIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleConfirmClear = () => {
    const empty = clearStudyHistory();
    setOverrideState(empty);
    setExpandedAttemptIds({});
    setConfirmingClear(false);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="rounded-xl border border-[#D8E1EC] bg-white p-6 sm:p-8">
          <p className="text-base text-[#475569]">Carregando desempenho...</p>
        </div>
      </div>
    );
  }

  const { attempts, studiedTopics } = studyState;

  if (attempts.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
          Meu desempenho
        </h1>
        <p className="mt-1 text-base text-[#475569]">
          Acompanhe sua evolução nos simulados e veja onde concentrar sua revisão.
        </p>

        <section
          className="mt-6 rounded-xl border border-[#D8E1EC] bg-white p-8 text-center sm:p-12"
          aria-labelledby="empty-performance-heading"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
            <BarChart3 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2
            id="empty-performance-heading"
            className="mt-4 font-heading text-2xl font-bold text-[#0F172A]"
          >
            Nenhum quiz realizado ainda
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-[#475569]">
            Ao concluir seu primeiro simulado de 10 questões, você verá aqui o
            gráfico de evolução das notas, o percentual por módulo e a lista de
            assuntos para revisar.
          </p>

          {studiedTopics.length > 0 && (
            <p className="mt-3 text-sm text-[#475569] tabular-nums">
              Assuntos estudados na teoria: {studiedTopics.length}/{TOTAL_TOPICS}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-base font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Fazer meu primeiro quiz
            </Link>
            <Link
              href="/teoria"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8E1EC] bg-white px-5 py-3 text-base font-medium text-[#0F172A] transition-[background-color] duration-150 hover:bg-[#EDF2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Explorar material teórico
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const totalAttempts = attempts.length;
  const avgScore =
    attempts.reduce((sum, item) => sum + item.score, 0) / totalAttempts;
  const avgPercentage = Math.round(
    attempts.reduce((sum, item) => sum + item.percentage, 0) / totalAttempts,
  );
  const bestAttempt = attempts.reduce((best, item) =>
    item.score > best.score ? item : best,
  );
  const topicErrors = computeTopicErrors(attempts);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
            Meu desempenho
          </h1>
          <p className="mt-1 text-base text-[#475569]">
            Acompanhe sua evolução nos simulados e priorize os assuntos com mais erros.
          </p>
        </div>

        <Link
          href="/quiz?novo=1"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-base font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Novo quiz
        </Link>
      </div>

      <section
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        aria-label="Resumo geral de desempenho"
      >
        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5">
          <p className="text-sm text-[#475569]">Quizzes realizados</p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-[#0F172A] tabular-nums">
            {totalAttempts}
          </p>
          <p className="mt-1 text-sm text-[#475569] tabular-nums">
            {totalAttempts * 10} questões respondidas
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5">
          <p className="text-sm text-[#475569]">Média geral</p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-[#1D4ED8] tabular-nums">
            {avgPercentage}%
          </p>
          <p className="mt-1 text-sm text-[#475569] tabular-nums">
            Nota média {formatScore(avgScore)} de 10,0
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5">
          <p className="text-sm text-[#475569]">Melhor resultado</p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-[#047857] tabular-nums">
            {formatScore(bestAttempt.score)} / 10,0
          </p>
          <p className="mt-1 text-sm text-[#475569] tabular-nums">
            {bestAttempt.percentage}% de aproveitamento
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5">
          <p className="text-sm text-[#475569]">Assuntos estudados</p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-[#0F172A] tabular-nums">
            {studiedTopics.length}/{TOTAL_TOPICS}
          </p>
          <p className="mt-1 text-sm text-[#475569] tabular-nums">
            {Math.round((studiedTopics.length / TOTAL_TOPICS) * 100)}% do conteúdo teórico
          </p>
        </div>
      </section>

      <PerformanceCharts attempts={attempts} />

      <section
        className="rounded-xl border border-[#D8E1EC] bg-white p-6"
        aria-labelledby="most-missed-heading"
      >
        <h2
          id="most-missed-heading"
          className="font-heading text-2xl font-bold text-[#0F172A]"
        >
          Assuntos com maior número de erros
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          Ranking acumulado dos temas que mais exigem revisão antes da prova.
        </p>

        {topicErrors.length === 0 ? (
          <div className="mt-5 rounded-lg bg-[#ECFDF5] p-5">
            <p className="text-base font-semibold text-[#047857]">
              Nenhum erro acumulado até o momento
            </p>
            <p className="mt-1 text-base text-[#475569]">
              Você acertou todas as questões nos quizzes registrados. Continue fazendo novos simulados para testar outros modelos.
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#D8E1EC]">
            {topicErrors.map((item, idx) => {
              const modTitle =
                MODULES_MAP[item.moduleId]?.shortTitle ?? item.moduleId;
              return (
                <li
                  key={`${item.moduleId}:${item.topicSlug}`}
                  className="flex flex-col gap-2 py-4 first:pt-2 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 text-sm font-semibold text-[#475569] tabular-nums">
                      {idx + 1}.
                    </span>
                    <div className="min-w-0">
                      <p className="text-base font-medium text-[#0F172A]">
                        {item.topicTitle}
                      </p>
                      <p className="text-sm text-[#475569] tabular-nums">
                        {modTitle} · {item.errors}{' '}
                        {item.errors === 1 ? 'erro' : 'erros'} em {item.total}{' '}
                        {item.total === 1 ? 'questão' : 'questões'}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/teoria/${item.moduleId}/${item.topicSlug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#1D4ED8] transition-[color] duration-150 hover:text-[#1E40AF] hover:underline"
                  >
                    Revisar teoria
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section
        className="rounded-xl border border-[#D8E1EC] bg-white"
        aria-labelledby="attempts-history-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8E1EC] p-6">
          <div>
            <h2
              id="attempts-history-heading"
              className="font-heading text-2xl font-bold text-[#0F172A]"
            >
              Histórico de tentativas
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Clique em uma tentativa para revisar as questões respondidas.
            </p>
          </div>
          <span className="text-sm text-[#475569] tabular-nums">
            {totalAttempts} {totalAttempts === 1 ? 'tentativa' : 'tentativas'}
          </span>
        </div>

        <ul className="divide-y divide-[#D8E1EC]">
          {attempts.map((attempt, idx) => {
            const isExpanded = Boolean(expandedAttemptIds[attempt.id]);
            const attemptNumber = totalAttempts - idx;

            return (
              <li key={attempt.id}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleAttempt(attempt.id)}
                  className="flex w-full flex-col gap-3 px-6 py-4 text-left transition-[background-color] duration-150 hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-0.5">
                    <p className="text-base font-medium text-[#0F172A] tabular-nums">
                      Tentativa #{attemptNumber}
                    </p>
                    <p className="text-sm text-[#475569] tabular-nums">
                      {formatDateTime(attempt.completedAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <span className="text-base font-semibold text-[#0F172A] tabular-nums">
                      Nota {formatScore(attempt.score)}
                    </span>
                    <span className="text-sm text-[#475569] tabular-nums">
                      {attempt.percentage}% ({attempt.correctCount}/
                      {attempt.correctCount + attempt.wrongCount})
                    </span>
                    <span className="text-sm text-[#475569] tabular-nums">
                      {formatDuration(attempt.durationSeconds)}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#475569] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-[#D8E1EC] bg-[#F6F8FB] px-6 py-4">
                    <ul className="divide-y divide-[#D8E1EC]">
                      {attempt.answers.map((ans, qIdx) => {
                        const modTitle =
                          MODULES_MAP[ans.moduleId]?.shortTitle ?? ans.moduleId;
                        return (
                          <li key={ans.questionId} className="py-3.5 first:pt-1 last:pb-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-sm text-[#475569] tabular-nums">
                                Questão {qIdx + 1} · {modTitle} · {ans.topicTitle}
                              </p>
                              <span
                                className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                                  ans.isCorrect
                                    ? 'text-[#047857]'
                                    : 'text-[#BE123C]'
                                }`}
                              >
                                {ans.isCorrect ? (
                                  <>
                                    <CheckCircle2
                                      className="h-4 w-4"
                                      aria-hidden="true"
                                    />
                                    Acertou
                                  </>
                                ) : (
                                  <>
                                    <XCircle
                                      className="h-4 w-4"
                                      aria-hidden="true"
                                    />
                                    Errou
                                  </>
                                )}
                              </span>
                            </div>

                            <p className="mt-1.5 text-base leading-relaxed text-[#0F172A]">
                              <MathText text={ans.statement} />
                            </p>

                            <p className="mt-1.5 text-sm text-[#475569]">
                              {ans.isCorrect
                                ? `Alternativa escolhida: ${OPTION_LETTERS[ans.selectedIndex]}`
                                : `Alternativa escolhida: ${OPTION_LETTERS[ans.selectedIndex]} · Correta: ${OPTION_LETTERS[ans.correctIndex]}`}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex flex-col gap-3 border-t border-[#D8E1EC] pt-6 sm:flex-row sm:items-center sm:justify-between">
        {!confirmingClear ? (
          <div className="flex w-full items-center justify-end">
            <button
              type="button"
              onClick={() => setConfirmingClear(true)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-[color,background-color] duration-150 hover:bg-[#FFF1F2] hover:text-[#BE123C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Limpar histórico
            </button>
          </div>
        ) : (
          <div className="flex w-full flex-col gap-3 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-[#0F172A]">
              Tem certeza? Isso apagará todas as tentativas de quiz e a marcação de assuntos estudados.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmClear}
                className="rounded-lg bg-[#BE123C] px-4 py-2 text-sm font-medium text-white transition-[background-color] duration-150 hover:bg-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
              >
                Confirmar limpeza
              </button>
              <button
                type="button"
                onClick={() => setConfirmingClear(false)}
                className="rounded-lg border border-[#D8E1EC] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-[background-color] duration-150 hover:bg-[#EDF2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
