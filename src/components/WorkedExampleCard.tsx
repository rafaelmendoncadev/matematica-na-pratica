import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { WorkedExample } from '@/types/math';
import { MathBlock, MathText } from '@/components/MathText';
import { DiagramRenderer } from '@/components/diagrams/DiagramRenderer';

interface WorkedExampleCardProps {
  example: WorkedExample;
  index?: number;
  contextLabel?: string;
  topicHref?: string;
}

export function WorkedExampleCard({
  example,
  index,
  contextLabel,
  topicHref,
}: WorkedExampleCardProps) {
  const headerMeta = [
    typeof index === 'number' ? `Exemplo ${index + 1}` : null,
    contextLabel ?? null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <article
      id={example.id}
      className="overflow-hidden rounded-xl border border-[#D8E1EC] bg-white"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E1EC] bg-[#F6F8FB] px-5 py-4 sm:px-6">
        <div className="min-w-0">
          {headerMeta && (
            <p className="mb-1 text-sm font-medium text-[#475569] tabular-nums">
              {headerMeta}
            </p>
          )}
          <h3 className="text-base font-semibold text-[#0F172A]">
            <MathText text={example.title} />
          </h3>
        </div>
        {topicHref && (
          <Link
            href={topicHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] transition-[color,opacity] duration-150 hover:underline"
          >
            <span>Revisar teoria</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </header>

      <div className="divide-y divide-[#D8E1EC]">
        <section className="px-5 py-4 sm:px-6">
          <p className="mb-2 text-sm font-semibold text-[#475569]">
            1. Enunciado
          </p>
          <p className="text-base leading-relaxed text-[#0F172A]">
            <MathText text={example.statement} />
          </p>
          {example.diagram && (
            <div className="mt-4 rounded-lg bg-[#F6F8FB] p-4">
              <DiagramRenderer diagram={example.diagram} />
            </div>
          )}
        </section>

        <section className="px-5 py-4 sm:px-6">
          <p className="mb-2 text-sm font-semibold text-[#475569]">
            2. Dados fornecidos
          </p>
          <ul className="space-y-1.5 text-base leading-relaxed text-[#0F172A]">
            {example.givenData.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>
                  <MathText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5 py-4 sm:px-6">
          <p className="mb-2 text-sm font-semibold text-[#475569]">
            3. Fórmula necessária
          </p>
          <div className="rounded-lg bg-[#EDF2F7] px-4 py-3">
            <p className="mb-1 text-sm font-medium text-[#475569]">
              <MathText text={example.formula.label} />
            </p>
            <MathBlock latex={example.formula.latex} className="text-[#0F172A]" />
          </div>
        </section>

        <section className="px-5 py-4 sm:px-6">
          <p className="mb-2.5 text-sm font-semibold text-[#475569]">
            4. Resolução passo a passo
          </p>
          <ol className="space-y-2.5">
            {example.steps.map((step, idx) => (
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
        </section>

        <section className="px-5 py-4 sm:px-6">
          <p className="mb-2 text-sm font-semibold text-[#475569]">
            5. Resultado final
          </p>
          <div className="flex items-start gap-2.5 rounded-lg bg-[#ECFDF5] px-4 py-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-[#0F172A]">
              <MathText text={example.finalResult} />
            </p>
          </div>
        </section>

        <section className="px-5 py-4 sm:px-6">
          <p className="mb-2 text-sm font-semibold text-[#475569]">
            6. Raciocínio utilizado
          </p>
          <p className="text-base leading-relaxed text-[#475569]">
            <MathText text={example.reasoning} />
          </p>
        </section>
      </div>
    </article>
  );
}
