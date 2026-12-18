'use client';

import { Suspense, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { MODULES, TOTAL_TOPICS } from '@/lib/modules-meta';
import { loadStudyState, toggleTopicStudied } from '@/lib/storage';
import { getTopicBySlug } from '@/data/theory';
import { ModuleGlyph } from '@/components/ModuleGlyph';

const FALLBACK_TOPIC_TITLES: Record<string, string> = {
  'razoes-trigonometricas': 'Razões trigonométricas',
  'lei-dos-senos-e-cossenos': 'Lei dos senos e lei dos cossenos',
  'relacoes-trigonometricas': 'Relações trigonométricas',
  'principio-fundamental-da-contagem': 'Princípio fundamental da contagem',
  permutacao: 'Permutação',
  arranjo: 'Arranjo',
  combinacao: 'Combinação',
  'espaco-amostral-e-eventos': 'Espaço amostral e eventos',
  probabilidades: 'Probabilidades',
  'prisma-e-cilindro': 'Prisma e cilindro',
  'piramide-e-cone': 'Pirâmide e cone',
  troncos: 'Tronco de pirâmide e tronco de cone',
  'graficos-e-tabelas': 'Análise de gráficos e tabelas',
  'medidas-de-tendencia-central': 'Medidas de tendência central',
};

type FilterMode = 'todos' | 'revisar' | 'pendentes';

const emptySubscribe = () => () => {};

function TeoriaDirectoryContent() {
  const searchParams = useSearchParams();
  const revisarParam = searchParams.get('revisar') ?? '';

  const reviewSlugs = new Set(
    revisarParam
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0),
  );
  const hasReviewFilter = reviewSlugs.size > 0;

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [studiedOverride, setStudiedOverride] = useState<string[] | null>(null);
  const [filterSelection, setFilterSelection] = useState<{
    param: string;
    mode: FilterMode;
  } | null>(null);

  const studiedTopics = useMemo(
    () =>
      !hydrated ? [] : (studiedOverride ?? loadStudyState().studiedTopics),
    [hydrated, studiedOverride],
  );

  const filterMode: FilterMode =
    filterSelection && filterSelection.param === revisarParam
      ? filterSelection.mode
      : hasReviewFilter
        ? 'revisar'
        : 'todos';

  const studiedSet = new Set(studiedTopics);
  const studiedCount = studiedTopics.filter((slug) =>
    MODULES.some((mod) => mod.topicSlugs.includes(slug)),
  ).length;
  const progressRatio =
    TOTAL_TOPICS > 0 ? Math.min(1, studiedCount / TOTAL_TOPICS) : 0;

  const handleToggleStudied = (slug: string) => {
    const next = toggleTopicStudied(slug);
    setStudiedOverride(next.studiedTopics);
  };

  const visibleModules = MODULES.map((mod) => {
    const slugs = mod.topicSlugs.filter((slug) => {
      if (filterMode === 'revisar') {
        return reviewSlugs.has(slug);
      }
      if (filterMode === 'pendentes') {
        return !studiedSet.has(slug);
      }
      return true;
    });
    return { mod, slugs };
  }).filter(({ slugs }) => slugs.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="border-b border-[#D8E1EC] pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Material teórico
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[#475569]">
              Escolha um módulo e avance assunto por assunto. Cada página traz teoria ilustrada, exemplos comentados e exercícios de fixação.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-xl border border-[#D8E1EC] bg-white px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#475569]">
                Progresso geral
              </span>
              <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                {studiedCount} de {TOTAL_TOPICS} estudados
              </span>
            </div>
            <div
              className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EDF2F7]"
              role="progressbar"
              aria-valuenow={studiedCount}
              aria-valuemin={0}
              aria-valuemax={TOTAL_TOPICS}
              aria-label="Progresso geral nos assuntos"
            >
              <div
                className="h-full w-full origin-left bg-[#1D4ED8] transition-[transform,opacity] duration-300"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>
        </div>

        {hasReviewFilter && (
          <div className="mt-6 flex flex-col gap-3 rounded-xl bg-[#FFF1F2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <RotateCcw
                className="mt-0.5 h-5 w-5 shrink-0 text-[#BE123C]"
                aria-hidden="true"
              />
              <div>
                <p className="text-base font-semibold text-[#0F172A]">
                  Assuntos selecionados para revisão
                </p>
                <p className="mt-0.5 text-sm text-[#475569] tabular-nums">
                  {reviewSlugs.size}{' '}
                  {reviewSlugs.size === 1
                    ? 'assunto destacado a partir do seu simulado.'
                    : 'assuntos destacados a partir do seu simulado.'}
                </p>
              </div>
            </div>
            <Link
              href="/teoria"
              className="text-sm font-medium text-[#BE123C] transition-[color,opacity] duration-150 hover:underline"
            >
              Limpar filtro de revisão
            </Link>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar assuntos"
            className="inline-flex rounded-lg bg-[#EDF2F7] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'todos'}
              onClick={() =>
                setFilterSelection({ param: revisarParam, mode: 'todos' })
              }
              className={`rounded-md px-4 py-2 text-base font-medium transition-[background-color,color] duration-150 ${
                filterMode === 'todos'
                  ? 'bg-white text-[#0F172A]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Todos os assuntos
            </button>

            {hasReviewFilter ? (
              <button
                type="button"
                role="tab"
                aria-selected={filterMode === 'revisar'}
                onClick={() =>
                  setFilterSelection({ param: revisarParam, mode: 'revisar' })
                }
                className={`rounded-md px-4 py-2 text-base font-medium tabular-nums transition-[background-color,color] duration-150 ${
                  filterMode === 'revisar'
                    ? 'bg-white text-[#0F172A]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Assuntos para revisar ({reviewSlugs.size})
              </button>
            ) : (
              <button
                type="button"
                role="tab"
                aria-selected={filterMode === 'pendentes'}
                onClick={() =>
                  setFilterSelection({ param: revisarParam, mode: 'pendentes' })
                }
                className={`rounded-md px-4 py-2 text-base font-medium transition-[background-color,color] duration-150 ${
                  filterMode === 'pendentes'
                    ? 'bg-white text-[#0F172A]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Ainda não estudados
              </button>
            )}
          </div>

          <Link
            href="/exemplos"
            className="inline-flex items-center gap-1.5 text-base font-medium text-[#1D4ED8] transition-[color,opacity] duration-150 hover:underline"
          >
            <span>Ver todos os exemplos resolvidos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {visibleModules.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#D8E1EC] bg-white p-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Nenhum assunto pendente neste filtro
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            Você já marcou todos os assuntos como estudados ou pode visualizar a lista completa.
          </p>
          <button
            type="button"
            onClick={() =>
              setFilterSelection({ param: revisarParam, mode: 'todos' })
            }
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-base font-semibold text-white transition-[background-color] duration-150 hover:bg-[#1E40AF]"
          >
            Mostrar todos os assuntos
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {visibleModules.map(({ mod, slugs }) => {
            const studiedInModule = mod.topicSlugs.filter((s) =>
              studiedSet.has(s),
            ).length;

            return (
              <section
                key={mod.id}
                className="overflow-hidden rounded-xl border border-[#D8E1EC] bg-white"
              >
                <div className="flex flex-col gap-3 border-b border-[#D8E1EC] bg-[#F6F8FB] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: mod.accentSoft,
                        color: mod.accent,
                      }}
                    >
                      <ModuleGlyph moduleId={mod.id} className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
                        {mod.title}
                      </h2>
                      <p className="mt-0.5 text-sm text-[#475569] tabular-nums">
                        {mod.topicSlugs.length} assuntos · {studiedInModule}{' '}
                        {studiedInModule === 1 ? 'estudado' : 'estudados'}
                      </p>
                    </div>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-[#475569]">
                    {mod.description}
                  </p>
                </div>

                <ul className="divide-y divide-[#D8E1EC]">
                  {slugs.map((slug) => {
                    const topic = getTopicBySlug(slug);
                    const title =
                      topic?.title ?? FALLBACK_TOPIC_TITLES[slug] ?? slug;
                    const isStudied = hydrated && studiedSet.has(slug);
                    const needsReview = reviewSlugs.has(slug);

                    return (
                      <li
                        key={slug}
                        className={`flex flex-col gap-3 px-5 py-4 transition-[background-color] duration-150 sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                          needsReview
                            ? 'bg-[#FFF1F2]/60 hover:bg-[#FFF1F2]'
                            : 'hover:bg-[#F6F8FB]'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-3.5">
                          <button
                            type="button"
                            onClick={() => handleToggleStudied(slug)}
                            disabled={!hydrated}
                            aria-pressed={isStudied}
                            aria-label={
                              isStudied
                                ? `Desmarcar ${title} como estudado`
                                : `Marcar ${title} como estudado`
                            }
                            className="mt-0.5 shrink-0 text-[#475569] transition-[color] duration-150 hover:text-[#1D4ED8] disabled:opacity-50"
                          >
                            {isStudied ? (
                              <CheckCircle2 className="h-5 w-5 text-[#047857]" />
                            ) : (
                              <Circle className="h-5 w-5 text-[#94A3B8]" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                              <Link
                                href={`/teoria/${mod.id}/${slug}`}
                                className="text-base font-semibold text-[#0F172A] transition-[color] duration-150 hover:text-[#1D4ED8]"
                              >
                                {title}
                              </Link>
                              {needsReview && (
                                <span className="text-sm font-medium text-[#BE123C]">
                                  Revisar após o quiz
                                </span>
                              )}
                              {isStudied && !needsReview && (
                                <span className="text-sm font-medium text-[#047857]">
                                  Estudado
                                </span>
                              )}
                            </div>

                            {topic?.summary && (
                              <p className="mt-1 text-base leading-relaxed text-[#475569]">
                                {topic.summary}
                              </p>
                            )}

                            {topic && (
                              <p className="mt-1 text-sm text-[#475569] tabular-nums">
                                {topic.examples.length} exemplos resolvidos ·{' '}
                                {topic.exercises.length} exercícios de fixação
                              </p>
                            )}
                          </div>
                        </div>

                        <Link
                          href={`/teoria/${mod.id}/${slug}`}
                          className="inline-flex shrink-0 items-center gap-1.5 self-start text-base font-medium text-[#1D4ED8] transition-[color,opacity] duration-150 hover:underline sm:self-center"
                        >
                          <span>Estudar assunto</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TeoriaPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-base text-[#475569]">
            Carregando diretório de teoria...
          </p>
        </div>
      }
    >
      <TeoriaDirectoryContent />
    </Suspense>
  );
}
