'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, CheckCircle2, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import type { PracticeExercise } from '@/types/math';
import { loadStudyState, toggleTopicStudied } from '@/lib/storage';
import { MathText } from '@/components/MathText';
import { DiagramRenderer } from '@/components/diagrams/DiagramRenderer';

interface ExerciseItemProps {
  exercise: PracticeExercise;
  index: number;
}

export function ExerciseItem({ exercise, index }: ExerciseItemProps) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <article
      id={exercise.id}
      className="rounded-xl border border-[#D8E1EC] bg-white p-5 sm:p-6"
    >
      <p className="mb-2 text-sm font-semibold text-[#475569] tabular-nums">
        Exercício {index + 1}
      </p>

      <p className="text-base leading-relaxed text-[#0F172A]">
        <MathText text={exercise.statement} />
      </p>

      {exercise.diagram && (
        <div className="mt-4 rounded-lg bg-[#F6F8FB] p-4">
          <DiagramRenderer diagram={exercise.diagram} />
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {exercise.hint && (
          <button
            type="button"
            aria-expanded={showHint}
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#EDF2F7] px-4 py-2 text-base font-medium text-[#0F172A] transition-[background-color,color] duration-150 hover:bg-[#E2E8F0]"
          >
            <Lightbulb className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
            <span>{showHint ? 'Ocultar dica' : 'Ver dica'}</span>
          </button>
        )}

        <button
          type="button"
          aria-expanded={showSolution}
          onClick={() => setShowSolution((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#EFF6FF] px-4 py-2 text-base font-medium text-[#1D4ED8] transition-[background-color,color] duration-150 hover:bg-[#DBEAFE]"
        >
          <span>
            {showSolution ? 'Ocultar resposta' : 'Ver resposta e resolução'}
          </span>
          {showSolution ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {showHint && exercise.hint && (
        <div className="mt-4 rounded-lg bg-[#EDF2F7] px-4 py-3">
          <p className="mb-1 text-sm font-semibold text-[#475569]">Dica</p>
          <p className="text-base leading-relaxed text-[#0F172A]">
            <MathText text={exercise.hint} />
          </p>
        </div>
      )}

      {showSolution && (
        <div className="mt-4 space-y-4 border-t border-[#D8E1EC] pt-4">
          <div className="rounded-lg bg-[#ECFDF5] px-4 py-3">
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[#047857]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Resposta</span>
            </div>
            <p className="text-base font-semibold text-[#0F172A]">
              <MathText text={exercise.answer} />
            </p>
          </div>

          {exercise.solutionSteps.length > 0 && (
            <div>
              <p className="mb-2.5 text-sm font-semibold text-[#475569]">
                Resolução passo a passo
              </p>
              <ol className="space-y-2">
                {exercise.solutionSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-6 shrink-0 pt-0.5 text-sm font-semibold text-[#1D4ED8] tabular-nums">
                      {idx + 1}.
                    </span>
                    <span className="text-base leading-relaxed text-[#0F172A]">
                      <MathText text={step} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

interface TopicStudiedToggleProps {
  slug: string;
}

const emptySubscribe = () => () => {};

export function TopicStudiedToggle({ slug }: TopicStudiedToggleProps) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [override, setOverride] = useState<{
    slug: string;
    studied: boolean;
  } | null>(null);

  const studied = !hydrated
    ? false
    : override && override.slug === slug
      ? override.studied
      : loadStudyState().studiedTopics.includes(slug);

  const handleToggle = () => {
    const next = toggleTopicStudied(slug);
    setOverride({ slug, studied: next.studiedTopics.includes(slug) });
  };

  return (
    <button
      type="button"
      aria-pressed={studied}
      disabled={!hydrated}
      onClick={handleToggle}
      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-base font-medium transition-[background-color,border-color,color] duration-150 ${
        studied
          ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
          : 'border-[#D8E1EC] bg-white text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
      } disabled:opacity-60`}
    >
      <Check
        className={`h-4 w-4 ${studied ? 'opacity-100' : 'opacity-40'}`}
        aria-hidden="true"
      />
      <span>{studied ? 'Assunto estudado' : 'Marcar como estudado'}</span>
    </button>
  );
}
