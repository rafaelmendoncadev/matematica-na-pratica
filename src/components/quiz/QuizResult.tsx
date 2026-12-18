'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import { ModuleGlyph } from '@/components/ModuleGlyph';
import { formatDuration, formatScore } from '@/lib/format';
import { MODULES, MODULES_MAP } from '@/lib/modules-meta';
import type { QuizAttempt } from '@/types/math';

interface QuizResultProps {
  attempt: QuizAttempt;
  onRetake: () => void;
}

function getResultFeedbackMessage(score: number): string {
  if (score >= 9) {
    return 'Excelente desempenho. Continue praticando para manter esse ritmo até a prova.';
  }
  if (score >= 7) {
    return 'Bom resultado. Revise os assuntos com erro para consolidar os detalhes antes da prova.';
  }
  if (score >= 5) {
    return 'Base em construção. Vale retomar a teoria dos pontos abaixo e refazer um novo quiz.';
  }
  return 'Bom ponto de partida para mapear o que revisar agora. Comece pelos assuntos listados abaixo.';
}

export function QuizResult({ attempt, onRetake }: QuizResultProps) {
  const missedSlugs = attempt.missedTopics.map((item) => item.topicSlug);
  const studyHref =
    missedSlugs.length > 0 ? `/teoria?revisar=${missedSlugs.join(',')}` : '/teoria';

  return (
    <section className="space-y-6" aria-labelledby="quiz-result-heading">
      <div className="rounded-xl border border-[#D8E1EC] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <h1
              id="quiz-result-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]"
            >
              Resultado do quiz
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#475569]">
              {getResultFeedbackMessage(attempt.score)}
            </p>
          </div>
          <div className="shrink-0 rounded-lg bg-[#EDF2F7] px-4 py-3 text-left sm:text-right">
            <p className="text-sm text-[#475569]">Nota final</p>
            <p className="font-heading text-2xl font-bold text-[#1D4ED8] tabular-nums">
              {formatScore(attempt.score)} / 10,0
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-lg bg-[#F6F8FB] p-4">
            <p className="text-sm text-[#475569]">Acertos</p>
            <p className="mt-1 font-heading text-2xl font-bold text-[#047857] tabular-nums">
              {attempt.correctCount}
            </p>
          </div>
          <div className="rounded-lg bg-[#F6F8FB] p-4">
            <p className="text-sm text-[#475569]">Erros</p>
            <p className="mt-1 font-heading text-2xl font-bold text-[#BE123C] tabular-nums">
              {attempt.wrongCount}
            </p>
          </div>
          <div className="rounded-lg bg-[#F6F8FB] p-4">
            <p className="text-sm text-[#475569]">Nota</p>
            <p className="mt-1 font-heading text-2xl font-bold text-[#0F172A] tabular-nums">
              {formatScore(attempt.score)}
            </p>
          </div>
          <div className="rounded-lg bg-[#F6F8FB] p-4">
            <p className="text-sm text-[#475569]">Aproveitamento</p>
            <p className="mt-1 font-heading text-2xl font-bold text-[#0F172A] tabular-nums">
              {attempt.percentage}%
            </p>
          </div>
          <div className="col-span-2 rounded-lg bg-[#F6F8FB] p-4 sm:col-span-1">
            <p className="text-sm text-[#475569]">Tempo utilizado</p>
            <p className="mt-1 font-heading text-2xl font-bold text-[#0F172A] tabular-nums">
              {formatDuration(attempt.durationSeconds)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#D8E1EC] pt-6 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-base font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Refazer quiz
          </button>
          <Link
            href={studyHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8E1EC] bg-white px-5 py-3 text-base font-medium text-[#0F172A] transition-[background-color,border-color] duration-150 hover:bg-[#EDF2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <BookOpen className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            Estudar assuntos que errei
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#D8E1EC] bg-white p-6">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Desempenho por módulo
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Distribuição de acertos nas 2 questões de cada módulo.
          </p>

          <div className="mt-5 space-y-4">
            {MODULES.map((mod) => {
              const stat = attempt.byModule[mod.id] ?? { correct: 0, total: 0 };
              const pct =
                stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;

              return (
                <div key={mod.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span style={{ color: mod.accent }} className="shrink-0">
                        <ModuleGlyph moduleId={mod.id} className="h-5 w-5" />
                      </span>
                      <span className="truncate text-base font-medium text-[#0F172A]">
                        {mod.title}
                      </span>
                    </div>
                    <span className="shrink-0 text-sm text-[#475569] tabular-nums">
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <div
                    className="h-2.5 w-full overflow-hidden rounded-full bg-[#EDF2F7]"
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${mod.title}: ${pct}%`}
                  >
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: mod.accent,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E1EC] bg-white p-6">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Assuntos com dificuldade
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Acesse diretamente a teoria dos temas em que houve erro.
          </p>

          {attempt.missedTopics.length === 0 ? (
            <div className="mt-5 rounded-lg bg-[#ECFDF5] p-5 text-[#0F172A]">
              <p className="text-base font-semibold text-[#047857]">
                Nenhum erro registrado nesta tentativa
              </p>
              <p className="mt-1 text-base text-[#475569]">
                Você acertou todas as 10 questões. Aproveite para revisar outros tópicos ou gerar mais um simulado.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-[#D8E1EC]">
              {attempt.missedTopics.map((item) => {
                const modTitle = MODULES_MAP[item.moduleId]?.shortTitle ?? item.moduleId;
                return (
                  <li
                    key={`${item.moduleId}:${item.topicSlug}`}
                    className="flex flex-col gap-2 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="text-base font-medium text-[#0F172A]">
                        {item.topicTitle}
                      </p>
                      <p className="text-sm text-[#475569] tabular-nums">
                        {modTitle} · {item.count === 1 ? '1 erro' : `${item.count} erros`}
                      </p>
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
        </div>
      </div>
    </section>
  );
}
