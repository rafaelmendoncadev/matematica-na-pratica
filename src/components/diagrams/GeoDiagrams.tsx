'use client';

import { useState } from 'react';
import type { DiagramSpec } from '@/types/math';

type Solid3DSpec = Extract<DiagramSpec, { kind: 'solid-3d' }>;
type SolidPart = 'base' | 'altura' | 'geratriz' | 'raio';

const OCHRE = '#B45309';
const OCHRE_SOFT = 'rgba(180, 83, 9, 0.16)';
const INK = '#0F172A';
const HIDDEN_INK = '#64748B';

function cleanSvgText(raw: string): string {
  return raw
    .replace(/\$/g, '')
    .replace(/\\sqrt\{([^}]+)\}/g, '√$1')
    .replace(/\\pi/g, 'π')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .trim();
}

function pickLabel(
  labels: Record<string, string>,
  keys: string[],
): string | undefined {
  for (const key of keys) {
    if (labels[key] !== undefined && labels[key] !== '') {
      return cleanSvgText(labels[key]);
    }
  }
  const lowerMap = new Map<string, string>();
  for (const [k, v] of Object.entries(labels)) {
    lowerMap.set(k.toLowerCase(), v);
  }
  for (const key of keys) {
    const val = lowerMap.get(key.toLowerCase());
    if (val !== undefined && val !== '') {
      return cleanSvgText(val);
    }
  }
  return undefined;
}

function LabelPill({
  x,
  y,
  text,
  accent = false,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  text: string;
  accent?: boolean;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const w = Math.max(30, text.length * 8.4 + 14);
  const rx =
    anchor === 'middle' ? x - w / 2 : anchor === 'start' ? x : x - w;

  return (
    <g>
      <rect
        x={rx}
        y={y - 14}
        width={w}
        height={24}
        rx={5}
        fill="#FFFFFF"
        fillOpacity={0.94}
        stroke={accent ? OCHRE : '#D8E1EC'}
        strokeWidth={1.1}
      />
      <text
        x={rx + w / 2}
        y={y + 3}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={600}
        fill={accent ? OCHRE : INK}
      >
        {text}
      </text>
    </g>
  );
}

const PART_DESCRIPTIONS: Record<SolidPart, string> = {
  base: 'Base: face ou região de apoio que define a área da base do sólido.',
  altura: 'Altura (h): distância perpendicular entre o topo/vértice e o plano da base.',
  geratriz:
    'Geratriz / Apótema (g): segmento inclinado na superfície lateral usado no cálculo da área lateral.',
  raio: 'Raio (R / r): distância do centro da base circular até a borda da circunferência.',
};

export function Solid3DDiagram({ diagram }: { diagram: Solid3DSpec }) {
  const [lockedPart, setLockedPart] = useState<SolidPart | null>(null);
  const [hoveredPart, setHoveredPart] = useState<SolidPart | null>(null);

  const activePart = hoveredPart ?? lockedPart;
  const { shape, labels } = diagram;

  const isHighlighted = (part: SolidPart) => activePart === part;
  const dimOpacity = (part: SolidPart) =>
    activePart && activePart !== part ? 0.38 : 1;

  // Determine available interactive buttons for this solid shape
  const availableParts: { id: SolidPart; label: string }[] = [
    { id: 'base', label: 'Base' },
    { id: 'altura', label: 'Altura (h)' },
  ];
  if (
    shape === 'pyramid-square' ||
    shape === 'cone' ||
    shape === 'frustum-pyramid' ||
    shape === 'frustum-cone'
  ) {
    availableParts.push({
      id: 'geratriz',
      label:
        shape === 'pyramid-square' || shape === 'frustum-pyramid'
          ? 'Apótema'
          : 'Geratriz (g)',
    });
  }
  if (shape === 'cylinder' || shape === 'cone' || shape === 'frustum-cone') {
    availableParts.push({
      id: 'raio',
      label: shape === 'frustum-cone' ? 'Raios (R / r)' : 'Raio (r)',
    });
  }

  // Extract common dimension labels
  const hLabel = pickLabel(labels, ['h', 'altura', 'H', 'height']);
  const rLabel = pickLabel(labels, ['r', 'raio', 'rMenor', 'r_menor', 'raioMenor', 'r2']);
  const bigRLabel = pickLabel(labels, ['R', 'R_maior', 'raioMaior', 'r_maior', 'r1']);
  const gLabel = pickLabel(labels, ['g', 'geratriz', 'ap', 'apotema', 'apótema', 'm', 'a_p']);

  const renderSolid = () => {
    switch (shape) {
      case 'prism-rect': {
        const lenLabel = pickLabel(labels, ['a', 'comprimento', 'l', 'base', 'b']);
        const depthLabel = pickLabel(labels, ['b', 'largura', 'profundidade', 'c', 'w']);
        const heightLabel = hLabel ?? pickLabel(labels, ['c', 'altura']);
        // Avoid duplicating b if both len and depth picked 'b'
        const resolvedDepth =
          labels.b && labels.a
            ? cleanSvgText(labels.b)
            : depthLabel && depthLabel !== lenLabel
              ? depthLabel
              : undefined;

        return (
          <g>
            {/* Base highlight */}
            <polygon
              points="126,226 306,226 374,182 194,182"
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
              stroke={isHighlighted('base') ? OCHRE : 'none'}
              strokeWidth={isHighlighted('base') ? 2.5 : 0}
              className="transition-opacity duration-150"
            />

            {/* Hidden back edges */}
            <g stroke={HIDDEN_INK} strokeWidth={1.6} strokeDasharray="5 4">
              <line x1={126} y1={226} x2={194} y2={182} />
              <line x1={194} y1={182} x2={374} y2={182} />
              <line x1={194} y1={182} x2={194} y2={52} />
            </g>

            {/* Visible edges */}
            <g stroke={INK} strokeWidth={2} strokeLinejoin="round" fill="none">
              <polygon points="126,226 306,226 306,96 126,96" />
              <polyline points="126,96 194,52 374,52 374,182 306,226" />
              <line x1={306} y1={96} x2={374} y2={52} />
            </g>

            {/* Highlighted height edge & dimension line */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <line
                x1={396}
                y1={52}
                x2={396}
                y2={182}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 1.8}
              />
              <line x1={390} y1={52} x2={402} y2={52} stroke={OCHRE} strokeWidth={1.6} />
              <line x1={390} y1={182} x2={402} y2={182} stroke={OCHRE} strokeWidth={1.6} />
              {isHighlighted('altura') && (
                <line
                  x1={306}
                  y1={96}
                  x2={306}
                  y2={226}
                  stroke={OCHRE}
                  strokeWidth={3}
                />
              )}
              {heightLabel && (
                <LabelPill
                  x={412}
                  y={120}
                  text={heightLabel}
                  anchor="start"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {lenLabel && (
              <LabelPill
                x={216}
                y={252}
                text={lenLabel}
                accent={isHighlighted('base')}
              />
            )}
            {resolvedDepth && (
              <LabelPill
                x={354}
                y={216}
                text={resolvedDepth}
                anchor="start"
                accent={isHighlighted('base')}
              />
            )}
          </g>
        );
      }

      case 'prism-tri': {
        const baseEdge = pickLabel(labels, ['b', 'l', 'a', 'base', 'lado']);
        const baseHeight = pickLabel(labels, ['hb', 'h_base', 'hBase', 'alturaBase']);

        return (
          <g>
            {/* Bottom triangular base */}
            <polygon
              points="126,222 330,222 214,174"
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
              stroke={isHighlighted('base') ? OCHRE : 'none'}
              strokeWidth={isHighlighted('base') ? 2.4 : 0}
              className="transition-opacity duration-150"
            />

            {/* Hidden back edges */}
            <g stroke={HIDDEN_INK} strokeWidth={1.6} strokeDasharray="5 4">
              <line x1={126} y1={222} x2={214} y2={174} />
              <line x1={330} y1={222} x2={214} y2={174} />
              <line x1={214} y1={174} x2={214} y2={52} />
            </g>

            {/* Visible edges */}
            <g stroke={INK} strokeWidth={2} strokeLinejoin="round" fill="none">
              <polygon points="126,100 330,100 214,52" />
              <line x1={126} y1={100} x2={126} y2={222} />
              <line x1={330} y1={100} x2={330} y2={222} />
              <line x1={126} y1={222} x2={330} y2={222} />
            </g>

            {/* Optional base triangle altitude */}
            {baseHeight && (
              <g>
                <line
                  x1={214}
                  y1={52}
                  x2={214}
                  y2={100}
                  stroke={OCHRE}
                  strokeWidth={1.6}
                  strokeDasharray="4 3"
                />
                <LabelPill x={228} y={76} text={baseHeight} anchor="start" accent />
              </g>
            )}

            {/* Height dimension line */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <line
                x1={356}
                y1={100}
                x2={356}
                y2={222}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 1.8}
              />
              <line x1={350} y1={100} x2={362} y2={100} stroke={OCHRE} strokeWidth={1.6} />
              <line x1={350} y1={222} x2={362} y2={222} stroke={OCHRE} strokeWidth={1.6} />
              {isHighlighted('altura') && (
                <line x1={330} y1={100} x2={330} y2={222} stroke={OCHRE} strokeWidth={3} />
              )}
              {hLabel && (
                <LabelPill
                  x={372}
                  y={162}
                  text={hLabel}
                  anchor="start"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {baseEdge && (
              <LabelPill
                x={228}
                y={248}
                text={baseEdge}
                accent={isHighlighted('base')}
              />
            )}
          </g>
        );
      }

      case 'cylinder': {
        const cx = 240;
        const topY = 66;
        const botY = 218;
        const rx = 96;
        const ry = 28;

        return (
          <g>
            {/* Bottom base fill */}
            <ellipse
              cx={cx}
              cy={botY}
              rx={rx}
              ry={ry}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
            />

            {/* Bottom hidden back arc */}
            <path
              d={`M ${cx - rx},${botY} A ${rx} ${ry} 0 0 1 ${cx + rx},${botY}`}
              fill="none"
              stroke={isHighlighted('base') ? OCHRE : HIDDEN_INK}
              strokeWidth={isHighlighted('base') ? 2.4 : 1.6}
              strokeDasharray="5 4"
            />
            {/* Bottom visible front arc */}
            <path
              d={`M ${cx - rx},${botY} A ${rx} ${ry} 0 0 0 ${cx + rx},${botY}`}
              fill="none"
              stroke={isHighlighted('base') ? OCHRE : INK}
              strokeWidth={isHighlighted('base') ? 2.8 : 2}
            />

            {/* Top ellipse */}
            <ellipse
              cx={cx}
              cy={topY}
              rx={rx}
              ry={ry}
              fill="#FFFFFF"
              fillOpacity={0.75}
              stroke={isHighlighted('base') ? OCHRE : INK}
              strokeWidth={isHighlighted('base') ? 2.6 : 2}
            />

            {/* Vertical sides */}
            <line x1={cx - rx} y1={topY} x2={cx - rx} y2={botY} stroke={INK} strokeWidth={2} />
            <line x1={cx + rx} y1={topY} x2={cx + rx} y2={botY} stroke={INK} strokeWidth={2} />

            {/* Central axis + height dimension */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <line
                x1={cx}
                y1={topY}
                x2={cx}
                y2={botY}
                stroke={isHighlighted('altura') ? OCHRE : '#94A3B8'}
                strokeWidth={isHighlighted('altura') ? 2.8 : 1.4}
                strokeDasharray="4 4"
              />
              <line
                x1={cx + rx + 26}
                y1={topY}
                x2={cx + rx + 26}
                y2={botY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 1.8}
              />
              <line
                x1={cx + rx + 20}
                y1={topY}
                x2={cx + rx + 32}
                y2={topY}
                stroke={OCHRE}
                strokeWidth={1.6}
              />
              <line
                x1={cx + rx + 20}
                y1={botY}
                x2={cx + rx + 32}
                y2={botY}
                stroke={OCHRE}
                strokeWidth={1.6}
              />
              {hLabel && (
                <LabelPill
                  x={cx + rx + 42}
                  y={(topY + botY) / 2}
                  text={hLabel}
                  anchor="start"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {/* Radius vector */}
            <g opacity={dimOpacity('raio')} className="transition-opacity duration-150">
              <line
                x1={cx}
                y1={topY}
                x2={cx + rx}
                y2={topY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('raio') ? 3.2 : 2}
              />
              <circle cx={cx} cy={topY} r={3.2} fill={OCHRE} />
              {(rLabel || bigRLabel) && (
                <LabelPill
                  x={cx + rx / 2}
                  y={topY - 22}
                  text={rLabel ?? bigRLabel ?? ''}
                  accent={isHighlighted('raio')}
                />
              )}
            </g>
          </g>
        );
      }

      case 'pyramid-square': {
        const apexX = 248;
        const apexY = 44;
        const fl = { x: 122, y: 232 };
        const fr = { x: 306, y: 232 };
        const br = { x: 374, y: 180 };
        const bl = { x: 190, y: 180 };
        const center = { x: 248, y: 206 };
        const rightMid = { x: (fr.x + br.x) / 2, y: (fr.y + br.y) / 2 };

        const sideLabel = pickLabel(labels, ['l', 'a', 'b', 'lado', 'base', 'aresta']);
        const baseApLabel = pickLabel(labels, ['ab', 'apBase', 'ap_base']);

        return (
          <g>
            {/* Base polygon */}
            <polygon
              points={`${fl.x},${fl.y} ${fr.x},${fr.y} ${br.x},${br.y} ${bl.x},${bl.y}`}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
              stroke={isHighlighted('base') ? OCHRE : 'none'}
              strokeWidth={isHighlighted('base') ? 2.4 : 0}
            />

            {/* Hidden back edges */}
            <g stroke={HIDDEN_INK} strokeWidth={1.6} strokeDasharray="5 4">
              <line x1={fl.x} y1={fl.y} x2={bl.x} y2={bl.y} />
              <line x1={bl.x} y1={bl.y} x2={br.x} y2={br.y} />
              <line x1={bl.x} y1={bl.y} x2={apexX} y2={apexY} />
            </g>

            {/* Visible edges */}
            <g stroke={INK} strokeWidth={2} strokeLinejoin="round" fill="none">
              <polyline points={`${fl.x},${fl.y} ${fr.x},${fr.y} ${br.x},${br.y}`} />
              <line x1={fl.x} y1={fl.y} x2={apexX} y2={apexY} />
              <line x1={fr.x} y1={fr.y} x2={apexX} y2={apexY} />
              <line x1={br.x} y1={br.y} x2={apexX} y2={apexY} />
            </g>

            {/* Base apothem segment */}
            <line
              x1={center.x}
              y1={center.y}
              x2={rightMid.x}
              y2={rightMid.y}
              stroke="#64748B"
              strokeWidth={1.5}
              strokeDasharray="3 3"
            />
            {baseApLabel && (
              <LabelPill x={(center.x + rightMid.x) / 2} y={center.y + 18} text={baseApLabel} />
            )}

            {/* Height h */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <polyline
                points={`${center.x},${center.y - 10} ${center.x + 10},${center.y - 10} ${center.x + 10},${center.y}`}
                fill="none"
                stroke={OCHRE}
                strokeWidth={1.4}
              />
              <line
                x1={apexX}
                y1={apexY}
                x2={center.x}
                y2={center.y}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 2}
                strokeDasharray={isHighlighted('altura') ? undefined : '5 3'}
              />
              <circle cx={center.x} cy={center.y} r={3} fill={OCHRE} />
              {hLabel && (
                <LabelPill
                  x={center.x - 14}
                  y={(apexY + center.y) / 2}
                  text={hLabel}
                  anchor="end"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {/* Pyramid apothem */}
            <g opacity={dimOpacity('geratriz')} className="transition-opacity duration-150">
              <line
                x1={apexX}
                y1={apexY}
                x2={rightMid.x}
                y2={rightMid.y}
                stroke={OCHRE}
                strokeWidth={isHighlighted('geratriz') ? 3.2 : 1.9}
              />
              {gLabel && (
                <LabelPill
                  x={(apexX + rightMid.x) / 2 + 16}
                  y={(apexY + rightMid.y) / 2 - 4}
                  text={gLabel}
                  anchor="start"
                  accent={isHighlighted('geratriz')}
                />
              )}
            </g>

            {sideLabel && (
              <LabelPill
                x={(fl.x + fr.x) / 2}
                y={fl.y + 24}
                text={sideLabel}
                accent={isHighlighted('base')}
              />
            )}
          </g>
        );
      }

      case 'cone': {
        const cx = 240;
        const botY = 218;
        const apexY = 44;
        const rx = 104;
        const ry = 30;

        return (
          <g>
            {/* Base ellipse fill */}
            <ellipse
              cx={cx}
              cy={botY}
              rx={rx}
              ry={ry}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
            />

            {/* Back hidden arc */}
            <path
              d={`M ${cx - rx},${botY} A ${rx} ${ry} 0 0 1 ${cx + rx},${botY}`}
              fill="none"
              stroke={isHighlighted('base') ? OCHRE : HIDDEN_INK}
              strokeWidth={isHighlighted('base') ? 2.4 : 1.6}
              strokeDasharray="5 4"
            />
            {/* Front visible arc */}
            <path
              d={`M ${cx - rx},${botY} A ${rx} ${ry} 0 0 0 ${cx + rx},${botY}`}
              fill="none"
              stroke={isHighlighted('base') ? OCHRE : INK}
              strokeWidth={isHighlighted('base') ? 2.8 : 2}
            />

            {/* Left slant edge */}
            <line
              x1={cx - rx}
              y1={botY}
              x2={cx}
              y2={apexY}
              stroke={INK}
              strokeWidth={2}
            />

            {/* Right slant edge (generatrix g) */}
            <g opacity={dimOpacity('geratriz')} className="transition-opacity duration-150">
              <line
                x1={cx + rx}
                y1={botY}
                x2={cx}
                y2={apexY}
                stroke={isHighlighted('geratriz') ? OCHRE : INK}
                strokeWidth={isHighlighted('geratriz') ? 3.2 : 2}
              />
              {gLabel && (
                <LabelPill
                  x={cx + rx / 2 + 16}
                  y={(apexY + botY) / 2 - 4}
                  text={gLabel}
                  anchor="start"
                  accent={isHighlighted('geratriz')}
                />
              )}
            </g>

            {/* Height h */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <polyline
                points={`${cx},${botY - 11} ${cx + 11},${botY - 11} ${cx + 11},${botY}`}
                fill="none"
                stroke={OCHRE}
                strokeWidth={1.4}
              />
              <line
                x1={cx}
                y1={apexY}
                x2={cx}
                y2={botY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 2}
                strokeDasharray={isHighlighted('altura') ? undefined : '5 3'}
              />
              {hLabel && (
                <LabelPill
                  x={cx - 14}
                  y={(apexY + botY) / 2 + 4}
                  text={hLabel}
                  anchor="end"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {/* Radius r */}
            <g opacity={dimOpacity('raio')} className="transition-opacity duration-150">
              <line
                x1={cx}
                y1={botY}
                x2={cx + rx}
                y2={botY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('raio') ? 3.2 : 2}
              />
              <circle cx={cx} cy={botY} r={3.2} fill={OCHRE} />
              {(rLabel || bigRLabel) && (
                <LabelPill
                  x={cx + rx / 2}
                  y={botY + 24}
                  text={rLabel ?? bigRLabel ?? ''}
                  accent={isHighlighted('raio')}
                />
              )}
            </g>
          </g>
        );
      }

      case 'frustum-pyramid': {
        const bfl = { x: 107, y: 234 };
        const bfr = { x: 323, y: 234 };
        const bbr = { x: 387, y: 186 };
        const bbl = { x: 171, y: 186 };
        const bCenter = { x: 247, y: 210 };

        const tfl = { x: 169, y: 92 };
        const tfr = { x: 289, y: 92 };
        const tbr = { x: 325, y: 64 };
        const tbl = { x: 205, y: 64 };
        const tCenter = { x: 247, y: 78 };

        const bRightMid = { x: (bfr.x + bbr.x) / 2, y: (bfr.y + bbr.y) / 2 };
        const tRightMid = { x: (tfr.x + tbr.x) / 2, y: (tfr.y + tbr.y) / 2 };

        const bigBaseLabel = pickLabel(labels, ['L', 'B', 'baseMaior', 'a', 'l1']);
        const smallBaseLabel = pickLabel(labels, ['l', 'b', 'baseMenor', 'l2']);

        return (
          <g>
            {/* Bottom & top bases */}
            <polygon
              points={`${bfl.x},${bfl.y} ${bfr.x},${bfr.y} ${bbr.x},${bbr.y} ${bbl.x},${bbl.y}`}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
              stroke={isHighlighted('base') ? OCHRE : 'none'}
              strokeWidth={isHighlighted('base') ? 2.4 : 0}
            />
            <polygon
              points={`${tfl.x},${tfl.y} ${tfr.x},${tfr.y} ${tbr.x},${tbr.y} ${tbl.x},${tbl.y}`}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#FFFFFF'}
              fillOpacity={0.8}
            />

            {/* Hidden back edges */}
            <g stroke={HIDDEN_INK} strokeWidth={1.6} strokeDasharray="5 4">
              <line x1={bfl.x} y1={bfl.y} x2={bbl.x} y2={bbl.y} />
              <line x1={bbl.x} y1={bbl.y} x2={bbr.x} y2={bbr.y} />
              <line x1={bbl.x} y1={bbl.y} x2={tbl.x} y2={tbl.y} />
            </g>

            {/* Visible edges */}
            <g stroke={INK} strokeWidth={2} strokeLinejoin="round" fill="none">
              <polygon
                points={`${tfl.x},${tfl.y} ${tfr.x},${tfr.y} ${tbr.x},${tbr.y} ${tbl.x},${tbl.y}`}
              />
              <polyline points={`${bfl.x},${bfl.y} ${bfr.x},${bfr.y} ${bbr.x},${bbr.y}`} />
              <line x1={bfl.x} y1={bfl.y} x2={tfl.x} y2={tfl.y} />
              <line x1={bfr.x} y1={bfr.y} x2={tfr.x} y2={tfr.y} />
              <line x1={bbr.x} y1={bbr.y} x2={tbr.x} y2={tbr.y} />
            </g>

            {/* Height h */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <polyline
                points={`${bCenter.x},${bCenter.y - 10} ${bCenter.x + 10},${bCenter.y - 10} ${bCenter.x + 10},${bCenter.y}`}
                fill="none"
                stroke={OCHRE}
                strokeWidth={1.4}
              />
              <line
                x1={tCenter.x}
                y1={tCenter.y}
                x2={bCenter.x}
                y2={bCenter.y}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 2}
                strokeDasharray={isHighlighted('altura') ? undefined : '5 3'}
              />
              <circle cx={tCenter.x} cy={tCenter.y} r={3} fill={OCHRE} />
              <circle cx={bCenter.x} cy={bCenter.y} r={3} fill={OCHRE} />
              {hLabel && (
                <LabelPill
                  x={bCenter.x - 14}
                  y={(tCenter.y + bCenter.y) / 2}
                  text={hLabel}
                  anchor="end"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {/* Slant apothem */}
            <g opacity={dimOpacity('geratriz')} className="transition-opacity duration-150">
              <line
                x1={tRightMid.x}
                y1={tRightMid.y}
                x2={bRightMid.x}
                y2={bRightMid.y}
                stroke={OCHRE}
                strokeWidth={isHighlighted('geratriz') ? 3.2 : 1.9}
              />
              {gLabel && (
                <LabelPill
                  x={(tRightMid.x + bRightMid.x) / 2 + 22}
                  y={(tRightMid.y + bRightMid.y) / 2}
                  text={gLabel}
                  anchor="start"
                  accent={isHighlighted('geratriz')}
                />
              )}
            </g>

            {bigBaseLabel && (
              <LabelPill
                x={(bfl.x + bfr.x) / 2}
                y={bfl.y + 24}
                text={bigBaseLabel}
                accent={isHighlighted('base')}
              />
            )}
            {smallBaseLabel && (
              <LabelPill
                x={(tfl.x + tfr.x) / 2}
                y={tbl.y - 18}
                text={smallBaseLabel}
                accent={isHighlighted('base')}
              />
            )}
          </g>
        );
      }

      case 'frustum-cone': {
        const cx = 240;
        const botY = 216;
        const topY = 74;
        const bigRx = 112;
        const bigRy = 32;
        const smallRx = 62;
        const smallRy = 18;

        return (
          <g>
            {/* Bottom base */}
            <ellipse
              cx={cx}
              cy={botY}
              rx={bigRx}
              ry={bigRy}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#EFF6FF'}
              fillOpacity={isHighlighted('base') ? 1 : 0.45}
            />
            <path
              d={`M ${cx - bigRx},${botY} A ${bigRx} ${bigRy} 0 0 1 ${cx + bigRx},${botY}`}
              fill="none"
              stroke={isHighlighted('base') ? OCHRE : HIDDEN_INK}
              strokeWidth={isHighlighted('base') ? 2.4 : 1.6}
              strokeDasharray="5 4"
            />
            <path
              d={`M ${cx - bigRx},${botY} A ${bigRx} ${bigRy} 0 0 0 ${cx + bigRx},${botY}`}
              fill="none"
              stroke={isHighlighted('base') ? OCHRE : INK}
              strokeWidth={isHighlighted('base') ? 2.8 : 2}
            />

            {/* Top base */}
            <ellipse
              cx={cx}
              cy={topY}
              rx={smallRx}
              ry={smallRy}
              fill={isHighlighted('base') ? OCHRE_SOFT : '#FFFFFF'}
              fillOpacity={0.85}
              stroke={isHighlighted('base') ? OCHRE : INK}
              strokeWidth={isHighlighted('base') ? 2.6 : 2}
            />

            {/* Left slant */}
            <line
              x1={cx - smallRx}
              y1={topY}
              x2={cx - bigRx}
              y2={botY}
              stroke={INK}
              strokeWidth={2}
            />

            {/* Right slant (generatrix g) */}
            <g opacity={dimOpacity('geratriz')} className="transition-opacity duration-150">
              <line
                x1={cx + smallRx}
                y1={topY}
                x2={cx + bigRx}
                y2={botY}
                stroke={isHighlighted('geratriz') ? OCHRE : INK}
                strokeWidth={isHighlighted('geratriz') ? 3.2 : 2}
              />
              {gLabel && (
                <LabelPill
                  x={cx + (smallRx + bigRx) / 2 + 18}
                  y={(topY + botY) / 2}
                  text={gLabel}
                  anchor="start"
                  accent={isHighlighted('geratriz')}
                />
              )}
            </g>

            {/* Height h */}
            <g opacity={dimOpacity('altura')} className="transition-opacity duration-150">
              <polyline
                points={`${cx},${botY - 10} ${cx + 10},${botY - 10} ${cx + 10},${botY}`}
                fill="none"
                stroke={OCHRE}
                strokeWidth={1.4}
              />
              <line
                x1={cx}
                y1={topY}
                x2={cx}
                y2={botY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('altura') ? 3 : 2}
                strokeDasharray={isHighlighted('altura') ? undefined : '5 3'}
              />
              {hLabel && (
                <LabelPill
                  x={cx - 14}
                  y={(topY + botY) / 2}
                  text={hLabel}
                  anchor="end"
                  accent={isHighlighted('altura')}
                />
              )}
            </g>

            {/* Radii R and r */}
            <g opacity={dimOpacity('raio')} className="transition-opacity duration-150">
              <line
                x1={cx}
                y1={topY}
                x2={cx + smallRx}
                y2={topY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('raio') ? 3 : 2}
              />
              <circle cx={cx} cy={topY} r={3} fill={OCHRE} />
              {rLabel && (
                <LabelPill
                  x={cx + smallRx / 2}
                  y={topY - 22}
                  text={rLabel}
                  accent={isHighlighted('raio')}
                />
              )}

              <line
                x1={cx}
                y1={botY}
                x2={cx + bigRx}
                y2={botY}
                stroke={OCHRE}
                strokeWidth={isHighlighted('raio') ? 3 : 2}
              />
              <circle cx={cx} cy={botY} r={3} fill={OCHRE} />
              {bigRLabel && (
                <LabelPill
                  x={cx + bigRx / 2}
                  y={botY + 24}
                  text={bigRLabel}
                  accent={isHighlighted('raio')}
                />
              )}
            </g>
          </g>
        );
      }
    }
  };

  return (
    <div className="w-full">
      {diagram.interactiveParts && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-medium text-[#475569]">
            Destacar elemento:
          </span>
          {availableParts.map((part) => {
            const active = activePart === part.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() =>
                  setLockedPart((prev) => (prev === part.id ? null : part.id))
                }
                onMouseEnter={() => setHoveredPart(part.id)}
                onMouseLeave={() => setHoveredPart(null)}
                aria-pressed={lockedPart === part.id}
                className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'border-[#B45309] bg-[#FFFBEB] text-[#B45309]'
                    : 'border-[#D8E1EC] bg-[#FFFFFF] text-[#475569] hover:border-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>
      )}

      <svg
        viewBox="0 0 500 282"
        className="h-auto w-full rounded-lg bg-[#F8FAFC]"
        role="img"
        aria-label={`Sólido geométrico: ${shape}`}
      >
        <defs>
          <pattern
            id="geo-draft-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        <rect width={500} height={282} fill="url(#geo-draft-grid)" />
        {renderSolid()}
      </svg>

      {diagram.interactiveParts && activePart && (
        <p className="mt-2.5 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-sm text-[#92400E]">
          {PART_DESCRIPTIONS[activePart]}
        </p>
      )}
    </div>
  );
}
