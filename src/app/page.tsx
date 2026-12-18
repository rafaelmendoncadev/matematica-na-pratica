'use client';

import { useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileText,
} from 'lucide-react';
import { MODULES, TOTAL_TOPICS } from '@/lib/modules-meta';
import { getDaysUntilExam } from '@/lib/format';
import { loadStudyState } from '@/lib/storage';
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

const PEDAGOGICAL_STEPS = [
  {
    title: '1. Teoria',
    description:
      'Leia a explicação direta de cada conceito, confira o significado de cada variável nas fórmulas e observe os diagramas ilustrativos.',
    href: '/teoria',
    linkLabel: 'Abrir material teórico',
  },
  {
    title: '2. Exemplos resolvidos',
    description:
      'Acompanhe questões comentadas em seis etapas: enunciado, dados fornecidos, fórmula necessária, resolução, resultado final e raciocínio.',
    href: '/exemplos',
    linkLabel: 'Explorar exemplos',
  },
  {
    title: '3. Fixação',
    description:
      'Tente resolver os exercícios de cada assunto no seu ritmo, revelando dicas e resoluções apenas quando quiser conferir.',
    href: '/teoria',
    linkLabel: 'Praticar nos assuntos',
  },
  {
    title: '4. Quiz simulado',
    description:
      'Responda a 10 questões inéditas que cobrem todos os módulos, com correção imediata e explicação detalhada para cada erro.',
    href: '/quiz',
    linkLabel: 'Iniciar simulado',
  },
  {
    title: '5. Revisão',
    description:
      'Consulte sua evolução por módulo no painel de desempenho e retorne diretamente aos assuntos que exigem mais atenção.',
    href: '/desempenho',
    linkLabel: 'Ver desempenho',
  },
] as const;

function formatDaysRemaining(days: number): string {
  if (days === 0) return 'Prova hoje';
  if (days === 1) return 'Falta 1 dia';
  return `Faltam ${days} dias`;
}

const emptySubscribe = () => () => {};

export default function HomePage() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const studiedTopics = useMemo(
    () => (hydrated ? loadStudyState().studiedTopics : []),
    [hydrated],
  );
  const daysUntilExam = useMemo(
    () => (hydrated ? getDaysUntilExam() : null),
    [hydrated],
  );

  const studiedSet = new Set(studiedTopics);
  const studiedCount = studiedTopics.filter((slug) =>
    MODULES.some((mod) => mod.topicSlugs.includes(slug)),
  ).length;
  const progressRatio = TOTAL_TOPICS > 0 ? Math.min(1, studiedCount / TOTAL_TOPICS) : 0;

  return (
    <div>
      <section className="-mt-16 border-b border-[#D8E1EC] bg-drafting-grid pt-24 pb-14 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#475569] tabular-nums">
            <Calendar className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <span>
              Prova de recuperação em 22/12
              {hydrated && daysUntilExam !== null
                ? ` · ${formatDaysRemaining(daysUntilExam)}`
                : ''}
            </span>
          </p>

          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl sm:leading-[1.12]">
            Prepare-se para sua recuperação de Matemática.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Aprenda a teoria, pratique com exercícios e descubra o quanto você já sabe.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/teoria"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-base font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#1E40AF] sm:w-auto"
            >
              <span>Começar a estudar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/quiz"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D8E1EC] bg-white px-6 py-3 text-base font-semibold text-[#0F172A] transition-[border-color,color,background-color] duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:w-auto"
            >
              <span>Fazer um simulado</span>
            </Link>
          </div>

          <div className="mx-auto mt-10 max-w-md rounded-xl border border-[#D8E1EC] bg-white/95 px-5 py-4 text-left">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#475569]">
                Progresso no roteiro
              </span>
              <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                {studiedCount} de {TOTAL_TOPICS} assuntos estudados
              </span>
            </div>
            <div
              className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EDF2F7]"
              role="progressbar"
              aria-valuenow={studiedCount}
              aria-valuemin={0}
              aria-valuemax={TOTAL_TOPICS}
              aria-label="Assuntos estudados"
            >
              <div
                className="h-full w-full origin-left bg-[#1D4ED8] transition-[transform,opacity] duration-300"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
              Módulos da recuperação
            </h2>
            <p className="mt-1.5 text-base text-[#475569]">
              Cinco frentes de estudo com os catorze assuntos essenciais para a prova.
            </p>
          </div>
          <Link
            href="/teoria"
            className="inline-flex items-center gap-1.5 text-base font-medium text-[#1D4ED8] transition-[color,opacity] duration-150 hover:underline"
          >
            <span>Ver diretório completo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => {
            const studiedInModule = mod.topicSlugs.filter((slug) =>
              studiedSet.has(slug),
            ).length;
            const totalInModule = mod.topicSlugs.length;

            return (
              <article
                key={mod.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#D8E1EC] bg-white"
              >
                <div className="p-5 sm:p-6">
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
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        {mod.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#475569] tabular-nums">
                        {totalInModule} assuntos · {studiedInModule}{' '}
                        {studiedInModule === 1 ? 'estudado' : 'estudados'}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    {mod.description}
                  </p>
                </div>

                <ul className="mt-auto divide-y divide-[#D8E1EC] border-t border-[#D8E1EC]">
                  {mod.topicSlugs.map((slug) => {
                    const topic = getTopicBySlug(slug);
                    const title =
                      topic?.title ?? FALLBACK_TOPIC_TITLES[slug] ?? slug;
                    const isStudied = hydrated && studiedSet.has(slug);

                    return (
                      <li key={slug}>
                        <Link
                          href={`/teoria/${mod.id}/${slug}`}
                          className="flex items-center justify-between gap-3 px-5 py-3 text-base text-[#0F172A] transition-[background-color,color] duration-150 hover:bg-[#F6F8FB] hover:text-[#1D4ED8] sm:px-6"
                        >
                          <span className="min-w-0 truncate">{title}</span>
                          {isStudied ? (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#047857]"
                              aria-label="Assunto estudado"
                            />
                          ) : (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#475569]"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}

          <aside className="flex flex-col justify-between rounded-xl border border-[#D8E1EC] bg-[#EDF2F7] p-5 sm:p-6">
            <div>
              <h3 className="text-base font-semibold text-[#0F172A]">
                Ferramentas de prática
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#475569]">
                Alterne entre leitura teórica, exemplos comentados, simulados inéditos e histórico de desempenho.
              </p>
            </div>

            <nav
              aria-label="Atalhos de estudo"
              className="mt-6 divide-y divide-[#D8E1EC] border-t border-[#D8E1EC]"
            >
              <Link
                href="/teoria"
                className="flex items-center justify-between gap-3 py-3 text-base font-medium text-[#0F172A] transition-[color] duration-150 hover:text-[#1D4ED8]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Material teórico</span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              </Link>
              <Link
                href="/exemplos"
                className="flex items-center justify-between gap-3 py-3 text-base font-medium text-[#0F172A] transition-[color] duration-150 hover:text-[#1D4ED8]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Exemplos resolvidos</span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              </Link>
              <Link
                href="/quiz"
                className="flex items-center justify-between gap-3 py-3 text-base font-medium text-[#0F172A] transition-[color] duration-150 hover:text-[#1D4ED8]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ClipboardCheck
                    className="h-4 w-4 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <span>Fazer um quiz</span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              </Link>
              <Link
                href="/desempenho"
                className="flex items-center justify-between gap-3 py-3 text-base font-medium text-[#0F172A] transition-[color] duration-150 hover:text-[#1D4ED8]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Meu desempenho</span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              </Link>
            </nav>
          </aside>
        </div>
      </section>

      <section className="border-t border-[#D8E1EC] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
            Sequência recomendada de estudo
          </h2>
          <p className="mt-1.5 text-base text-[#475569]">
            Cada etapa foi pensada para construir segurança antes da avaliação de 22/12.
          </p>

          <ol className="mt-8 divide-y divide-[#D8E1EC] border-y border-[#D8E1EC]">
            {PEDAGOGICAL_STEPS.map((step) => (
              <li
                key={step.title}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
              >
                <div className="max-w-3xl">
                  <h3 className="text-base font-semibold text-[#0F172A] tabular-nums">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                </div>
                <Link
                  href={step.href}
                  className="inline-flex shrink-0 items-center gap-1.5 text-base font-medium text-[#1D4ED8] transition-[color,opacity] duration-150 hover:underline"
                >
                  <span>{step.linkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
