import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Lightbulb,
} from 'lucide-react';
import type { ModuleId, TopicContent } from '@/types/math';
import { MODULES, MODULES_MAP } from '@/lib/modules-meta';
import {
  getAllTopics,
  getTopicBySlug,
  getTopicsByModule,
} from '@/data/theory';
import { MathBlock, MathText } from '@/components/MathText';
import { ModuleGlyph } from '@/components/ModuleGlyph';
import { DiagramRenderer } from '@/components/diagrams/DiagramRenderer';
import { WorkedExampleCard } from '@/components/WorkedExampleCard';
import {
  ExerciseItem,
  TopicStudiedToggle,
} from '@/components/ExerciseItem';

interface TopicPageProps {
  params: Promise<{ modulo: string; assunto: string }>;
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { modulo, assunto } = await params;
  const moduleMeta = MODULES_MAP[modulo as ModuleId];

  const topic =
    getTopicBySlug(assunto) ??
    getAllTopics().find((t) => t.slug === assunto && t.moduleId === modulo);

  if (!moduleMeta || !topic || topic.moduleId !== modulo) {
    notFound();
  }

  const orderedTopics = MODULES.flatMap((mod) => {
    const modTopics = getTopicsByModule(mod.id);
    if (modTopics.length > 0) {
      return mod.topicSlugs
        .map((s) => modTopics.find((t) => t.slug === s) ?? getTopicBySlug(s))
        .filter((t): t is TopicContent => Boolean(t));
    }
    return mod.topicSlugs
      .map((s) => getTopicBySlug(s))
      .filter((t): t is TopicContent => Boolean(t));
  });

  const navPool = orderedTopics.length > 0 ? orderedTopics : getAllTopics();
  const currentIndex = navPool.findIndex((t) => t.slug === topic.slug);
  const prevTopic = currentIndex > 0 ? navPool[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < navPool.length - 1
      ? navPool[currentIndex + 1]
      : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <nav
        aria-label="Caminho de navegação"
        className="flex flex-wrap items-center gap-1.5 text-sm text-[#475569]"
      >
        <Link
          href="/teoria"
          className="transition-[color] duration-150 hover:text-[#1D4ED8]"
        >
          Material teórico
        </Link>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
        <Link
          href="/teoria"
          className="transition-[color] duration-150 hover:text-[#1D4ED8]"
        >
          {moduleMeta.title}
        </Link>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
        <span className="font-medium text-[#0F172A]">{topic.title}</span>
      </nav>

      <header className="mt-6 border-b border-[#D8E1EC] pb-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-medium text-[#475569] tabular-nums">
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-md"
                style={{
                  backgroundColor: moduleMeta.accentSoft,
                  color: moduleMeta.accent,
                }}
              >
                <ModuleGlyph moduleId={moduleMeta.id} className="h-4 w-4" />
              </span>
              <span>
                {moduleMeta.title} · {topic.examples.length} exemplos ·{' '}
                {topic.exercises.length} exercícios
              </span>
            </div>

            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              {topic.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              <MathText text={topic.summary} />
            </p>
          </div>

          <div className="shrink-0">
            <TopicStudiedToggle slug={topic.slug} />
          </div>
        </div>
      </header>

      <section aria-label="Diagrama principal" className="mt-8">
        <div className="rounded-xl border border-[#D8E1EC] bg-white p-5 sm:p-6">
          <DiagramRenderer diagram={topic.mainDiagram} />
        </div>
      </section>

      <div className="mt-10 space-y-8">
        {topic.sections.map((section, secIdx) => (
          <section
            key={secIdx}
            className="rounded-xl border border-[#D8E1EC] bg-white p-5 sm:p-7"
          >
            <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
              {section.heading}
            </h2>

            <div className="mt-4 space-y-3.5">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base leading-relaxed text-[#0F172A]"
                >
                  <MathText text={paragraph} />
                </p>
              ))}
            </div>

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 space-y-2 text-base leading-relaxed text-[#0F172A]">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <span>
                      <MathText text={bullet} />
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {section.formulas && section.formulas.length > 0 && (
              <div className="mt-6 space-y-4">
                {section.formulas.map((formula, fIdx) => (
                  <div
                    key={fIdx}
                    className="rounded-lg bg-[#EDF2F7] px-4 py-4 sm:px-5"
                  >
                    <p className="text-base font-semibold text-[#0F172A]">
                      <MathText text={formula.label} />
                    </p>
                    <MathBlock
                      latex={formula.latex}
                      className="mt-2 text-[#0F172A]"
                    />
                    {formula.variables.length > 0 && (
                      <div className="mt-3 overflow-x-auto border-t border-[#D8E1EC] pt-3">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr className="border-b border-[#D8E1EC] text-sm font-semibold text-[#475569]">
                              <th className="py-2 pr-4 font-semibold">Símbolo</th>
                              <th className="py-2 font-semibold">Significado</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#D8E1EC] text-sm text-[#0F172A]">
                            {formula.variables.map((v, vIdx) => (
                              <tr key={vIdx}>
                                <td className="py-2 pr-4 font-medium whitespace-nowrap">
                                  <MathText text={v.symbol} />
                                </td>
                                <td className="py-2 text-[#475569]">
                                  <MathText text={v.meaning} />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.diagram && (
              <div className="mt-6 rounded-lg bg-[#F6F8FB] p-4">
                <DiagramRenderer diagram={section.diagram} />
              </div>
            )}

            {section.tip && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-[#EFF6FF] px-4 py-3.5">
                <Lightbulb
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#1D4ED8]">
                    Dica de prova
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-[#0F172A]">
                    <MathText text={section.tip} />
                  </p>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {topic.examples.length > 0 && (
        <section className="mt-12 border-t border-[#D8E1EC] pt-10">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
            Exemplos resolvidos
          </h2>
          <p className="mt-1.5 text-base text-[#475569]">
            Veja a resolução detalhada em seis etapas para fixar como montar cada questão.
          </p>
          <div className="mt-6 space-y-6">
            {topic.examples.map((example, idx) => (
              <WorkedExampleCard
                key={example.id}
                example={example}
                index={idx}
              />
            ))}
          </div>
        </section>
      )}

      {topic.exercises.length > 0 && (
        <section className="mt-12 border-t border-[#D8E1EC] pt-10">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
            Exercícios de fixação
          </h2>
          <p className="mt-1.5 text-base text-[#475569]">
            Resolva primeiro no papel e use os botões abaixo apenas quando precisar conferir.
          </p>
          <div className="mt-6 space-y-5">
            {topic.exercises.map((exercise, idx) => (
              <ExerciseItem
                key={exercise.id}
                exercise={exercise}
                index={idx}
              />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12 rounded-xl border border-[#D8E1EC] bg-[#EDF2F7] p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
              Pronto para testar o que aprendeu?
            </h2>
            <p className="mt-1.5 text-base text-[#475569]">
              Faça um simulado de 10 questões com correção imediata e feedback passo a passo.
            </p>
          </div>
          <Link
            href="/quiz"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-base font-semibold text-white transition-[background-color] duration-150 hover:bg-[#1E40AF]"
          >
            <span>Praticar no quiz</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <nav
        aria-label="Navegação entre assuntos"
        className="mt-10 grid gap-4 border-t border-[#D8E1EC] pt-6 sm:grid-cols-2"
      >
        <div>
          {prevTopic && (
            <Link
              href={`/teoria/${prevTopic.moduleId}/${prevTopic.slug}`}
              className="flex items-center gap-3 rounded-xl border border-[#D8E1EC] bg-white px-4 py-3.5 text-left transition-[border-color,color] duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm text-[#475569]">Assunto anterior</p>
                <p className="truncate text-base font-semibold text-[#0F172A]">
                  {prevTopic.title}
                </p>
              </div>
            </Link>
          )}
        </div>

        <div>
          {nextTopic && (
            <Link
              href={`/teoria/${nextTopic.moduleId}/${nextTopic.slug}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#D8E1EC] bg-white px-4 py-3.5 text-right transition-[border-color,color] duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm text-[#475569]">Próximo assunto</p>
                <p className="truncate text-base font-semibold text-[#0F172A]">
                  {nextTopic.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
