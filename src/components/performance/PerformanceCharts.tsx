'use client';

import { useState } from 'react';
import { ModuleGlyph } from '@/components/ModuleGlyph';
import { formatDateTime, formatScore } from '@/lib/format';
import { MODULES } from '@/lib/modules-meta';
import type { ModuleId, QuizAttempt } from '@/types/math';

interface PerformanceChartsProps {
  attempts: QuizAttempt[];
}

export function PerformanceCharts({ attempts }: PerformanceChartsProps) {
  // Stored newest-first in localStorage; reverse for chronological left-to-right chart
  const chronological = [...attempts].reverse();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const activeIdx =
    selectedIdx !== null && selectedIdx < chronological.length
      ? selectedIdx
      : chronological.length - 1;
  const activeAttempt = chronological[activeIdx];

  const width = 600;
  const height = 240;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const baselineY = padTop + plotH;

  const points = chronological.map((attempt, idx) => {
    const x =
      chronological.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (chronological.length - 1)) * plotW;
    const clampedScore = Math.max(0, Math.min(10, attempt.score));
    const y = padTop + ((10 - clampedScore) / 10) * plotH;
    return { x, y, attempt, index: idx };
  });

  const linePath =
    points.length > 1
      ? points
          .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(' ')
      : '';

  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${baselineY.toFixed(1)} L ${points[0].x.toFixed(1)} ${baselineY.toFixed(1)} Z`
      : '';

  const moduleTotals: Record<ModuleId, { correct: number; total: number }> = {
    trigonometria: { correct: 0, total: 0 },
    combinatoria: { correct: 0, total: 0 },
    probabilidade: { correct: 0, total: 0 },
    'geometria-espacial': { correct: 0, total: 0 },
    estatistica: { correct: 0, total: 0 },
  };

  for (const attempt of attempts) {
    for (const mod of MODULES) {
      const stat = attempt.byModule?.[mod.id];
      if (stat) {
        moduleTotals[mod.id].correct += stat.correct;
        moduleTotals[mod.id].total += stat.total;
      }
    }
  }

  const labelStep =
    chronological.length <= 6 ? 1 : Math.ceil(chronological.length / 6);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section
        className="rounded-xl border border-[#D8E1EC] bg-white p-6"
        aria-labelledby="chart-evolution-heading"
      >
        <div className="flex flex-col gap-1">
          <h2
            id="chart-evolution-heading"
            className="font-heading text-2xl font-bold text-[#0F172A]"
          >
            Evolução das notas
          </h2>
          <p className="text-sm text-[#475569]">
            Histórico cronológico de pontuação (escala de 0 a 10).
          </p>
        </div>

        <div className="mt-4">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label="Gráfico de evolução das notas de 0 a 10 ao longo das tentativas"
          >
            {[0, 2.5, 5, 7.5, 10].map((tick) => {
              const y = padTop + ((10 - tick) / 10) * plotH;
              const isMajor = tick === 0 || tick === 5 || tick === 10;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke={tick === 0 ? '#D8E1EC' : '#EDF2F7'}
                    strokeWidth="1"
                  />
                  {isMajor && (
                    <text
                      x={padLeft - 10}
                      y={y + 5}
                      textAnchor="end"
                      fontSize={14}
                      fill="#475569"
                      className="tabular-nums"
                    >
                      {tick}
                    </text>
                  )}
                </g>
              );
            })}

            {areaPath && (
              <path d={areaPath} fill="#1D4ED8" fillOpacity={0.1} />
            )}

            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {points.length === 1 && (
              <line
                x1={padLeft}
                y1={points[0].y}
                x2={width - padRight}
                y2={points[0].y}
                stroke="#1D4ED8"
                strokeOpacity={0.25}
                strokeDasharray="4 4"
                strokeWidth="1.5"
              />
            )}

            {points.map((pt) => {
              const isActive = pt.index === activeIdx;
              const showXLabel =
                pt.index === 0 ||
                pt.index === points.length - 1 ||
                pt.index % labelStep === 0;

              return (
                <g key={pt.attempt.id}>
                  {showXLabel && (
                    <text
                      x={pt.x}
                      y={height - 10}
                      textAnchor="middle"
                      fontSize={14}
                      fill="#475569"
                      className="tabular-nums"
                    >
                      #{pt.index + 1}
                    </text>
                  )}

                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 7 : 4.5}
                    fill={isActive ? '#1D4ED8' : '#FFFFFF'}
                    stroke="#1D4ED8"
                    strokeWidth={isActive ? 2.5 : 2}
                    className="cursor-pointer transition-[r,fill] duration-150"
                    tabIndex={0}
                    role="button"
                    aria-label={`Tentativa ${pt.index + 1}: nota ${formatScore(pt.attempt.score)}`}
                    onMouseEnter={() => setSelectedIdx(pt.index)}
                    onFocus={() => setSelectedIdx(pt.index)}
                    onClick={() => setSelectedIdx(pt.index)}
                  >
                    <title>
                      {`Tentativa #${pt.index + 1}: nota ${formatScore(pt.attempt.score)} (${pt.attempt.percentage}%)`}
                    </title>
                  </circle>
                </g>
              );
            })}
          </svg>
        </div>

        {activeAttempt && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F6F8FB] px-4 py-2.5 text-sm text-[#475569] tabular-nums">
            <span className="font-medium text-[#0F172A]">
              Tentativa #{activeIdx + 1} · Nota {formatScore(activeAttempt.score)} ({activeAttempt.percentage}%)
            </span>
            <span>{formatDateTime(activeAttempt.completedAt)}</span>
          </div>
        )}
      </section>

      <section
        className="rounded-xl border border-[#D8E1EC] bg-white p-6"
        aria-labelledby="chart-modules-heading"
      >
        <div className="flex flex-col gap-1">
          <h2
            id="chart-modules-heading"
            className="font-heading text-2xl font-bold text-[#0F172A]"
          >
            Acerto por módulo
          </h2>
          <p className="text-sm text-[#475569]">
            Percentual acumulado de respostas corretas em todos os quizzes.
          </p>
        </div>

        <div className="mt-6 space-y-5">
          {MODULES.map((mod) => {
            const stat = moduleTotals[mod.id];
            const pct =
              stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;

            return (
              <div key={mod.id} className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span style={{ color: mod.accent }} className="shrink-0">
                      <ModuleGlyph moduleId={mod.id} className="h-5 w-5" />
                    </span>
                    <span className="truncate text-base font-medium text-[#0F172A]">
                      {mod.title}
                    </span>
                  </div>
                  <span className="shrink-0 text-sm text-[#475569] tabular-nums">
                    {stat.total > 0
                      ? `${pct}% (${stat.correct}/${stat.total})`
                      : 'Sem questões'}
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
      </section>
    </div>
  );
}
