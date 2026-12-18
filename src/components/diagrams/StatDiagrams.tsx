'use client';

import { useState } from 'react';
import type { DiagramSpec } from '@/types/math';
import { MathText } from '@/components/MathText';

type BarChartSpec = Extract<DiagramSpec, { kind: 'bar-chart' }>;
type PieChartSpec = Extract<DiagramSpec, { kind: 'pie-chart' }>;
type LineChartSpec = Extract<DiagramSpec, { kind: 'line-chart' }>;
type DataTableSpec = Extract<DiagramSpec, { kind: 'data-table' }>;
type OrderedStripSpec = Extract<DiagramSpec, { kind: 'ordered-strip' }>;

const PIE_PALETTE = [
  '#0369A1',
  '#0F766E',
  '#1D4ED8',
  '#B45309',
  '#6D28D9',
  '#475569',
  '#0284C7',
  '#059669',
];

function formatNumber(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

function niceScale(maxVal: number): { max: number; ticks: number[] } {
  const safeMax = maxVal <= 0 ? 10 : maxVal;
  const roughStep = safeMax / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  let niceNorm = 1;
  if (norm > 5) niceNorm = 10;
  else if (norm > 2) niceNorm = 5;
  else if (norm > 1) niceNorm = 2;

  const step = niceNorm * mag;
  const top = Math.ceil(safeMax / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= top + step * 0.001; v += step) {
    ticks.push(Math.round(v * 1000) / 1000);
  }
  return { max: top || 10, ticks };
}

function truncateLabel(label: string, maxChars: number): string {
  if (label.length <= maxChars) return label;
  return `${label.slice(0, maxChars - 1)}…`;
}

function computePieSlices(
  data: { label: string; value: number }[],
  total: number,
  cx: number,
  cy: number,
  r: number,
) {
  let cumulativeRatio = 0;
  return data.map((item, idx) => {
    const val = Math.max(0, item.value);
    const ratio = total > 0 ? val / total : 0;
    const startAngle = -Math.PI / 2 + cumulativeRatio * Math.PI * 2;
    cumulativeRatio += ratio;
    const endAngle = -Math.PI / 2 + cumulativeRatio * Math.PI * 2;
    const sweep = endAngle - startAngle;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = sweep > Math.PI ? 1 : 0;
    const color = PIE_PALETTE[idx % PIE_PALETTE.length];

    const midAngle = startAngle + sweep / 2;
    const labelX = cx + r * 0.62 * Math.cos(midAngle);
    const labelY = cy + r * 0.62 * Math.sin(midAngle) + 5;

    return {
      ...item,
      val,
      pct: Math.round(ratio * 1000) / 10,
      ratio,
      color,
      path: `M ${cx},${cy} L ${x1},${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2},${y2} Z`,
      labelX,
      labelY,
    };
  });
}

function PieSvgAndLegend({
  data,
  showPercent = true,
  unit,
}: {
  data: { label: string; value: number }[];
  showPercent?: boolean;
  unit?: string;
}) {
  const total = data.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  const cx = 132;
  const cy = 128;
  const r = 98;
  const slices = computePieSlices(data, total, cx, cy, r);

  return (
    <div className="grid grid-cols-1 items-center gap-4 rounded-lg bg-[#F8FAFC] p-4 sm:grid-cols-[260px_1fr]">
      <svg
        viewBox="0 0 264 256"
        className="mx-auto h-auto w-full max-w-[250px]"
        role="img"
        aria-label="Gráfico de setores"
      >
        {total === 0 ? (
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#E2E8F0"
            stroke="#CBD5E1"
            strokeWidth={1.5}
          />
        ) : slices.filter((s) => s.val > 0).length === 1 ? (
          (() => {
            const single = slices.find((s) => s.val > 0)!;
            return (
              <g>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={single.color}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
                {showPercent && (
                  <text
                    x={cx}
                    y={cy + 5}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={700}
                    fill="#FFFFFF"
                  >
                    100%
                  </text>
                )}
              </g>
            );
          })()
        ) : (
          slices.map((slice, idx) =>
            slice.val > 0 ? (
              <g key={`${slice.label}-${idx}`}>
                <path
                  d={slice.path}
                  fill={slice.color}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
                {showPercent && slice.ratio >= 0.08 && (
                  <text
                    x={slice.labelX}
                    y={slice.labelY}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={700}
                    fill="#FFFFFF"
                  >
                    {formatNumber(slice.pct)}%
                  </text>
                )}
              </g>
            ) : null,
          )
        )}
      </svg>

      <ul className="space-y-2">
        {slices.map((slice, idx) => (
          <li
            key={`${slice.label}-${idx}`}
            className="flex items-center justify-between gap-3 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-sm"
          >
            <span className="flex items-center gap-2.5 font-medium text-[#0F172A]">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-xs"
                style={{ backgroundColor: slice.color }}
                aria-hidden="true"
              />
              <span>{slice.label}</span>
            </span>
            <span className="shrink-0 font-semibold text-[#475569] tabular-nums">
              {formatNumber(slice.val)}
              {unit ? ` ${unit}` : ''}
              {showPercent ? ` (${formatNumber(slice.pct)}%)` : ''}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BarChartDiagram({ diagram }: { diagram: BarChartSpec }) {
  const [viewMode, setViewMode] = useState<'bar' | 'pie'>('bar');
  const { title, data, unit, yLabel, horizontal, allowTogglePie } = diagram;

  const hasHighlight = data.some((d) => d.highlight);
  const maxVal = Math.max(0, ...data.map((d) => d.value));
  const { max: scaleMax, ticks } = niceScale(maxVal);

  const renderBarChart = () => {
    if (horizontal) {
      const rowH = 38;
      const topPad = 24;
      const botPad = 42;
      const leftPad = 128;
      const rightPad = 56;
      const width = 520;
      const height = Math.max(190, topPad + data.length * rowH + botPad);
      const plotW = width - leftPad - rightPad;

      return (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full rounded-lg bg-[#F8FAFC]"
          role="img"
          aria-label={title ?? 'Gráfico de barras horizontais'}
        >
          {/* Vertical gridlines */}
          {ticks.map((tick) => {
            const x = leftPad + (tick / scaleMax) * plotW;
            return (
              <g key={tick}>
                <line
                  x1={x}
                  y1={topPad}
                  x2={x}
                  y2={height - botPad}
                  stroke="#E2E8F0"
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={height - botPad + 18}
                  textAnchor="middle"
                  fontSize={13}
                  fill="#475569"
                >
                  {formatNumber(tick)}
                </text>
              </g>
            );
          })}

          {/* Baseline axis */}
          <line
            x1={leftPad}
            y1={topPad}
            x2={leftPad}
            y2={height - botPad}
            stroke="#94A3B8"
            strokeWidth={1.4}
          />

          {/* Bars */}
          {data.map((item, idx) => {
            const y = topPad + idx * rowH + 6;
            const barH = 24;
            const barW = Math.max(2, (Math.max(0, item.value) / scaleMax) * plotW);
            const fill = item.highlight
              ? '#1D4ED8'
              : hasHighlight
                ? '#94A3B8'
                : '#0369A1';
            const valueText = unit
              ? `${formatNumber(item.value)} ${unit}`
              : formatNumber(item.value);

            return (
              <g key={`${item.label}-${idx}`}>
                <text
                  x={leftPad - 10}
                  y={y + 17}
                  textAnchor="end"
                  fontSize={13}
                  fontWeight={item.highlight ? 700 : 500}
                  fill="#0F172A"
                >
                  {truncateLabel(item.label, 16)}
                </text>
                <rect
                  x={leftPad}
                  y={y}
                  width={barW}
                  height={barH}
                  rx={4}
                  fill={fill}
                />
                <text
                  x={leftPad + barW + 8}
                  y={y + 17}
                  fontSize={13}
                  fontWeight={700}
                  fill={item.highlight ? '#1D4ED8' : '#0F172A'}
                >
                  {valueText}
                </text>
              </g>
            );
          })}

          {yLabel && (
            <text
              x={leftPad + plotW / 2}
              y={height - 6}
              textAnchor="middle"
              fontSize={13}
              fontWeight={600}
              fill="#475569"
            >
              {yLabel}
            </text>
          )}
        </svg>
      );
    }

    // Vertical bar chart
    const width = Math.max(480, 90 + data.length * 68);
    const height = 276;
    const leftPad = 62;
    const rightPad = 24;
    const topPad = 32;
    const botPad = 50;
    const plotW = width - leftPad - rightPad;
    const plotH = height - topPad - botPad;
    const slotW = plotW / Math.max(1, data.length);
    const barW = Math.min(48, Math.max(22, slotW * 0.56));

    return (
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[400px] rounded-lg bg-[#F8FAFC]"
          role="img"
          aria-label={title ?? 'Gráfico de colunas'}
        >
          {yLabel && (
            <text
              x={16}
              y={topPad + plotH / 2}
              textAnchor="middle"
              fontSize={13}
              fontWeight={600}
              fill="#475569"
              transform={`rotate(-90 16 ${topPad + plotH / 2})`}
            >
              {yLabel}
            </text>
          )}

          {/* Horizontal gridlines */}
          {ticks.map((tick) => {
            const y = topPad + plotH - (tick / scaleMax) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={leftPad}
                  y1={y}
                  x2={width - rightPad}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth={1}
                />
                <text
                  x={leftPad - 8}
                  y={y + 4.5}
                  textAnchor="end"
                  fontSize={13}
                  fill="#475569"
                >
                  {formatNumber(tick)}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={leftPad}
            y1={topPad}
            x2={leftPad}
            y2={topPad + plotH}
            stroke="#94A3B8"
            strokeWidth={1.4}
          />
          <line
            x1={leftPad}
            y1={topPad + plotH}
            x2={width - rightPad}
            y2={topPad + plotH}
            stroke="#94A3B8"
            strokeWidth={1.4}
          />

          {/* Bars */}
          {data.map((item, idx) => {
            const cx = leftPad + slotW * idx + slotW / 2;
            const barH = Math.max(2, (Math.max(0, item.value) / scaleMax) * plotH);
            const y = topPad + plotH - barH;
            const fill = item.highlight
              ? '#1D4ED8'
              : hasHighlight
                ? '#94A3B8'
                : '#0369A1';
            const valueText = unit
              ? `${formatNumber(item.value)} ${unit}`
              : formatNumber(item.value);

            return (
              <g key={`${item.label}-${idx}`}>
                <rect
                  x={cx - barW / 2}
                  y={y}
                  width={barW}
                  height={barH}
                  rx={4}
                  fill={fill}
                />
                <text
                  x={cx}
                  y={y - 8}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={700}
                  fill={item.highlight ? '#1D4ED8' : '#0F172A'}
                >
                  {valueText}
                </text>
                <text
                  x={cx}
                  y={topPad + plotH + 22}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={item.highlight ? 700 : 500}
                  fill="#0F172A"
                >
                  {truncateLabel(item.label, 12)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <div className="w-full">
      {(title || allowTogglePie) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {title ? (
            <h4 className="text-base font-semibold text-[#0F172A]">{title}</h4>
          ) : (
            <span />
          )}

          {allowTogglePie && (
            <div
              role="group"
              aria-label="Alternar visualização do gráfico"
              className="inline-flex rounded-lg border border-[#D8E1EC] bg-[#EDF2F7] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('bar')}
                aria-pressed={viewMode === 'bar'}
                className={`rounded-md px-3 py-1 text-sm font-semibold transition-colors duration-150 ${
                  viewMode === 'bar'
                    ? 'bg-[#FFFFFF] text-[#0369A1] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Barras
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pie')}
                aria-pressed={viewMode === 'pie'}
                className={`rounded-md px-3 py-1 text-sm font-semibold transition-colors duration-150 ${
                  viewMode === 'pie'
                    ? 'bg-[#FFFFFF] text-[#0369A1] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Setores
              </button>
            </div>
          )}
        </div>
      )}

      {viewMode === 'pie' && allowTogglePie ? (
        <PieSvgAndLegend data={data} showPercent unit={unit} />
      ) : (
        renderBarChart()
      )}
    </div>
  );
}

export function PieChartDiagram({ diagram }: { diagram: PieChartSpec }) {
  return (
    <div className="w-full">
      {diagram.title && (
        <h4 className="mb-3 text-base font-semibold text-[#0F172A]">
          {diagram.title}
        </h4>
      )}
      <PieSvgAndLegend
        data={diagram.data}
        showPercent={diagram.showPercent ?? true}
      />
    </div>
  );
}

export function LineChartDiagram({ diagram }: { diagram: LineChartSpec }) {
  const { title, data, unit, yLabel } = diagram;
  const maxVal = Math.max(0, ...data.map((d) => d.value));
  const { max: scaleMax, ticks } = niceScale(maxVal);

  const width = Math.max(480, 90 + data.length * 70);
  const height = 276;
  const leftPad = 62;
  const rightPad = 28;
  const topPad = 34;
  const botPad = 50;
  const plotW = width - leftPad - rightPad;
  const plotH = height - topPad - botPad;

  const points = data.map((item, idx) => {
    const x =
      data.length <= 1
        ? leftPad + plotW / 2
        : leftPad + (idx / (data.length - 1)) * plotW;
    const y = topPad + plotH - (Math.max(0, item.value) / scaleMax) * plotH;
    return { x, y, ...item };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints =
    points.length > 0
      ? `${points[0].x},${topPad + plotH} ${polylinePoints} ${points[points.length - 1].x},${topPad + plotH}`
      : '';

  return (
    <div className="w-full">
      {title && (
        <h4 className="mb-3 text-base font-semibold text-[#0F172A]">{title}</h4>
      )}

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[400px] rounded-lg bg-[#F8FAFC]"
          role="img"
          aria-label={title ?? 'Gráfico de linha'}
        >
          {yLabel && (
            <text
              x={16}
              y={topPad + plotH / 2}
              textAnchor="middle"
              fontSize={13}
              fontWeight={600}
              fill="#475569"
              transform={`rotate(-90 16 ${topPad + plotH / 2})`}
            >
              {yLabel}
            </text>
          )}

          {/* Horizontal gridlines */}
          {ticks.map((tick) => {
            const y = topPad + plotH - (tick / scaleMax) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={leftPad}
                  y1={y}
                  x2={width - rightPad}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth={1}
                />
                <text
                  x={leftPad - 8}
                  y={y + 4.5}
                  textAnchor="end"
                  fontSize={13}
                  fill="#475569"
                >
                  {formatNumber(tick)}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={leftPad}
            y1={topPad}
            x2={leftPad}
            y2={topPad + plotH}
            stroke="#94A3B8"
            strokeWidth={1.4}
          />
          <line
            x1={leftPad}
            y1={topPad + plotH}
            x2={width - rightPad}
            y2={topPad + plotH}
            stroke="#94A3B8"
            strokeWidth={1.4}
          />

          {/* Area under line */}
          {areaPoints && (
            <polygon points={areaPoints} fill="#0369A1" fillOpacity={0.09} />
          )}

          {/* Line */}
          {polylinePoints && (
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="#0369A1"
              strokeWidth={2.6}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}

          {/* Data dots & labels */}
          {points.map((pt, idx) => {
            const valueText = unit
              ? `${formatNumber(pt.value)} ${unit}`
              : formatNumber(pt.value);
            return (
              <g key={`${pt.label}-${idx}`}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={5}
                  fill="#0369A1"
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={700}
                  fill="#0F172A"
                >
                  {valueText}
                </text>
                <text
                  x={pt.x}
                  y={topPad + plotH + 22}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={500}
                  fill="#0F172A"
                >
                  {truncateLabel(pt.label, 12)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function DataTableDiagram({ diagram }: { diagram: DataTableSpec }) {
  return (
    <div className="w-full">
      {diagram.title && (
        <h4 className="mb-3 text-base font-semibold text-[#0F172A]">
          {diagram.title}
        </h4>
      )}

      <div className="overflow-x-auto rounded-lg border border-[#D8E1EC] bg-[#FFFFFF]">
        <table className="w-full border-collapse text-left text-sm tabular-nums">
          <thead>
            <tr className="border-b border-[#D8E1EC] bg-[#F8FAFC]">
              {diagram.headers.map((header, idx) => (
                <th
                  key={`${header}-${idx}`}
                  scope="col"
                  className="px-4 py-3 font-semibold text-[#0F172A]"
                >
                  <MathText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {diagram.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`border-b border-[#D8E1EC] last:border-b-0 ${
                  rIdx % 2 === 1 ? 'bg-[#F8FAFC]/60' : 'bg-[#FFFFFF]'
                }`}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-2.5 text-[#0F172A] ${
                      cIdx === 0 ? 'font-medium' : 'text-[#475569]'
                    }`}
                  >
                    <MathText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function OrderedStripDiagram({ diagram }: { diagram: OrderedStripSpec }) {
  const highlighted = new Set(diagram.highlightIndices ?? []);

  return (
    <div className="w-full rounded-lg bg-[#F8FAFC] px-4 py-4">
      {diagram.label && (
        <p className="mb-3 text-sm font-medium text-[#475569]">
          <MathText text={diagram.label} />
        </p>
      )}

      <div
        className="flex flex-wrap items-center gap-2"
        role="list"
        aria-label={diagram.label ?? 'Sequência ordenada de valores'}
      >
        {diagram.values.map((val, idx) => {
          const isHighlighted = highlighted.has(idx);
          return (
            <div
              key={`${String(val)}-${idx}`}
              role="listitem"
              className="flex flex-col items-center gap-1"
            >
              <span
                className={`inline-flex min-w-[44px] items-center justify-center rounded-lg px-3 py-2 text-base font-semibold tabular-nums transition-colors duration-150 ${
                  isHighlighted
                    ? 'border-2 border-[#0369A1] bg-[#F0F9FF] text-[#0369A1]'
                    : 'border border-[#D8E1EC] bg-[#FFFFFF] text-[#0F172A]'
                }`}
              >
                {typeof val === 'number' ? formatNumber(val) : <MathText text={val} />}
              </span>
              <span className="text-sm text-[#475569] tabular-nums">
                {idx + 1}º
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
