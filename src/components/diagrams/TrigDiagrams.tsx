'use client';

import { useState } from 'react';
import type { DiagramSpec } from '@/types/math';

type RightTriangleSpec = Extract<DiagramSpec, { kind: 'right-triangle' }>;
type ObliqueTriangleSpec = Extract<DiagramSpec, { kind: 'oblique-triangle' }>;
type TrigRelationsSpec = Extract<DiagramSpec, { kind: 'trig-relations' }>;

type NotableAngle = 30 | 45 | 60;

interface NotableConfig {
  angle: NotableAngle;
  opp: string;
  adj: string;
  hyp: string;
  sinNum: string;
  sinDen: string;
  cosNum: string;
  cosDen: string;
  tanVal: string;
  tanNum?: string;
  tanDen?: string;
  // Triangle vertex coordinates (bottom-left acute, bottom-right 90°, top-right)
  ax: number;
  ay: number;
  cx: number;
  cy: number;
  by: number;
}

const NOTABLE_CONFIGS: Record<NotableAngle, NotableConfig> = {
  30: {
    angle: 30,
    opp: '1',
    adj: '√3',
    hyp: '2',
    sinNum: '1',
    sinDen: '2',
    cosNum: '√3',
    cosDen: '2',
    tanVal: '',
    tanNum: '√3',
    tanDen: '3',
    ax: 56,
    ay: 222,
    cx: 286,
    cy: 222,
    by: 89,
  },
  45: {
    angle: 45,
    opp: '1',
    adj: '1',
    hyp: '√2',
    sinNum: '√2',
    sinDen: '2',
    cosNum: '√2',
    cosDen: '2',
    tanVal: '1',
    ax: 94,
    ay: 222,
    cx: 274,
    cy: 222,
    by: 42,
  },
  60: {
    angle: 60,
    opp: '√3',
    adj: '1',
    hyp: '2',
    sinNum: '√3',
    sinDen: '2',
    cosNum: '1',
    cosDen: '2',
    tanVal: '√3',
    ax: 138,
    ay: 222,
    cx: 252,
    cy: 222,
    by: 34,
  },
};

function cleanSvgText(raw: string): string {
  return raw
    .replace(/\$/g, '')
    .replace(/\\sqrt\{([^}]+)\}/g, '√$1')
    .replace(/\\circ/g, '°')
    .replace(/\\theta/g, 'θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\pi/g, 'π')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .trim();
}

function SvgFraction({
  x,
  y,
  num,
  den,
  color = '#0F172A',
}: {
  x: number;
  y: number;
  num: string;
  den: string;
  color?: string;
}) {
  const barWidth = Math.max(num.length, den.length) * 8 + 10;
  return (
    <g>
      <text
        x={x}
        y={y - 6}
        textAnchor="middle"
        fontSize={14}
        fontWeight={600}
        fill={color}
      >
        {num}
      </text>
      <line
        x1={x - barWidth / 2}
        y1={y - 1}
        x2={x + barWidth / 2}
        y2={y - 1}
        stroke={color}
        strokeWidth={1.5}
      />
      <text
        x={x}
        y={y + 14}
        textAnchor="middle"
        fontSize={14}
        fontWeight={600}
        fill={color}
      >
        {den}
      </text>
    </g>
  );
}

export function RightTriangleDiagram({
  diagram,
}: {
  diagram: RightTriangleSpec;
}) {
  const [selectedAngle, setSelectedAngle] = useState<NotableAngle>(30);
  const isNotable = Boolean(diagram.interactiveNotable);
  const notable = NOTABLE_CONFIGS[selectedAngle];

  const anglePos = diagram.anglePos ?? 'bottom-left';
  const highlights = new Set(diagram.highlight ?? []);

  // Determine which geometric edge is highlighted
  const oppIsVertical = anglePos === 'bottom-left';
  const verticalHighlighted = oppIsVertical
    ? highlights.has('opposite')
    : highlights.has('adjacent');
  const horizontalHighlighted = oppIsVertical
    ? highlights.has('adjacent')
    : highlights.has('opposite');
  const hypHighlighted = highlights.has('hypotenuse');

  // Coordinates: standard static triangle vs interactive notable triangle
  const ax = isNotable ? notable.ax : 76;
  const ay = isNotable ? notable.ay : 220;
  const cx = isNotable ? notable.cx : 368;
  const cy = isNotable ? notable.cy : 220;
  const by = isNotable ? notable.by : 56;
  const bx = cx;

  const sideA = isNotable ? notable.opp : cleanSvgText(diagram.a);
  const sideB = isNotable ? notable.adj : cleanSvgText(diagram.b);
  const sideC = isNotable ? notable.hyp : cleanSvgText(diagram.c);
  const angleText = isNotable
    ? `${notable.angle}°`
    : diagram.angleLabel
      ? cleanSvgText(diagram.angleLabel)
      : '';

  // Midpoint & normal offset for hypotenuse label
  const hmx = (ax + bx) / 2;
  const hmy = (ay + by) / 2;
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  // Normal pointing up-left away from triangle interior
  const nx = dy / len;
  const ny = -dx / len;
  const hypLabelX = hmx + nx * 22;
  const hypLabelY = hmy + ny * 22 + 5;

  // Angle arc geometry
  const showBottomLeftArc = isNotable || (angleText && anglePos === 'bottom-left');
  const showTopRightArc = !isNotable && angleText && anglePos === 'top-right';

  const arcRadius = 36;
  const hypAngleFromA = Math.atan2(by - ay, bx - ax); // negative
  const arcStartAX = ax + arcRadius;
  const arcStartAY = ay;
  const arcEndAX = ax + arcRadius * Math.cos(hypAngleFromA);
  const arcEndAY = ay + arcRadius * Math.sin(hypAngleFromA);
  const labelAngleA = hypAngleFromA / 2;
  const labelAX = ax + (arcRadius + 24) * Math.cos(labelAngleA);
  const labelAY = ay + (arcRadius + 24) * Math.sin(labelAngleA) + 4;

  // Top-right angle arc (from vertical downward pi/2 to hypotenuse direction)
  const hypAngleFromB = Math.atan2(ay - by, ax - bx); // > pi/2
  const arcStartBX = bx;
  const arcStartBY = by + arcRadius;
  const arcEndBX = bx + arcRadius * Math.cos(hypAngleFromB);
  const arcEndBY = by + arcRadius * Math.sin(hypAngleFromB);
  const labelAngleB = (Math.PI / 2 + hypAngleFromB) / 2;
  const labelBX = bx + (arcRadius + 24) * Math.cos(labelAngleB) - 6;
  const labelBY = by + (arcRadius + 24) * Math.sin(labelAngleB) + 4;

  const viewBoxWidth = isNotable ? 560 : 480;
  const viewBoxHeight = 272;

  return (
    <div className="w-full">
      {isNotable && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-[#475569]">
            Selecione o ângulo notável:
          </span>
          <div
            role="group"
            aria-label="Ângulos notáveis"
            className="inline-flex rounded-lg border border-[#D8E1EC] bg-[#EDF2F7] p-0.5"
          >
            {([30, 45, 60] as const).map((deg) => {
              const active = selectedAngle === deg;
              return (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setSelectedAngle(deg)}
                  aria-pressed={active}
                  className={`rounded-md px-3.5 py-1.5 text-sm font-semibold tabular-nums transition-colors duration-150 ${
                    active
                      ? 'bg-[#FFFFFF] text-[#1D4ED8] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {deg}°
                </button>
              );
            })}
          </div>
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="h-auto w-full rounded-lg bg-[#F8FAFC]"
        role="img"
        aria-label={
          isNotable
            ? `Triângulo retângulo com ângulo notável de ${selectedAngle} graus`
            : 'Diagrama de triângulo retângulo'
        }
      >
        <defs>
          <pattern
            id="trig-draft-grid"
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

        <rect width={viewBoxWidth} height={viewBoxHeight} fill="url(#trig-draft-grid)" />

        {/* Subtle triangle interior fill */}
        <polygon
          points={`${ax},${ay} ${cx},${cy} ${bx},${by}`}
          fill="#FFFFFF"
          fillOpacity={0.85}
        />

        {/* Right-angle square marker at (cx, cy) */}
        <polyline
          points={`${cx - 16},${cy} ${cx - 16},${cy - 16} ${cx},${cy - 16}`}
          fill="#EFF6FF"
          stroke="#1D4ED8"
          strokeWidth={1.6}
        />

        {/* Angle arc bottom-left */}
        {showBottomLeftArc && (
          <g>
            <path
              d={`M ${ax},${ay} L ${arcStartAX},${arcStartAY} A ${arcRadius} ${arcRadius} 0 0 0 ${arcEndAX},${arcEndAY} Z`}
              fill="#1D4ED8"
              fillOpacity={0.12}
            />
            <path
              d={`M ${arcStartAX},${arcStartAY} A ${arcRadius} ${arcRadius} 0 0 0 ${arcEndAX},${arcEndAY}`}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth={2}
            />
            <text
              x={labelAX}
              y={labelAY}
              textAnchor="middle"
              fontSize={14}
              fontWeight={700}
              fill="#1D4ED8"
            >
              {angleText}
            </text>
          </g>
        )}

        {/* Angle arc top-right */}
        {showTopRightArc && (
          <g>
            <path
              d={`M ${bx},${by} L ${arcStartBX},${arcStartBY} A ${arcRadius} ${arcRadius} 0 0 1 ${arcEndBX},${arcEndBY} Z`}
              fill="#1D4ED8"
              fillOpacity={0.12}
            />
            <path
              d={`M ${arcStartBX},${arcStartBY} A ${arcRadius} ${arcRadius} 0 0 1 ${arcEndBX},${arcEndBY}`}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth={2}
            />
            <text
              x={labelBX}
              y={labelBY}
              textAnchor="middle"
              fontSize={14}
              fontWeight={700}
              fill="#1D4ED8"
            >
              {angleText}
            </text>
          </g>
        )}

        {/* Base leg (b) */}
        <line
          x1={ax}
          y1={ay}
          x2={cx}
          y2={cy}
          stroke={horizontalHighlighted ? '#1D4ED8' : '#0F172A'}
          strokeWidth={horizontalHighlighted ? 3.2 : 2.2}
          strokeLinecap="round"
        />

        {/* Vertical leg (a) */}
        <line
          x1={cx}
          y1={cy}
          x2={bx}
          y2={by}
          stroke={verticalHighlighted ? '#1D4ED8' : '#0F172A'}
          strokeWidth={verticalHighlighted ? 3.2 : 2.2}
          strokeLinecap="round"
        />

        {/* Hypotenuse (c) */}
        <line
          x1={ax}
          y1={ay}
          x2={bx}
          y2={by}
          stroke={hypHighlighted ? '#1D4ED8' : '#0F172A'}
          strokeWidth={hypHighlighted ? 3.2 : 2.2}
          strokeLinecap="round"
        />

        {/* Vertices dots */}
        <circle cx={ax} cy={ay} r={3.5} fill="#0F172A" />
        <circle cx={cx} cy={cy} r={3.5} fill="#0F172A" />
        <circle cx={bx} cy={by} r={3.5} fill="#0F172A" />

        {/* Side labels */}
        {sideA && (
          <g>
            <rect
              x={cx + 10}
              y={(cy + by) / 2 - 13}
              width={Math.max(32, sideA.length * 9 + 14)}
              height={26}
              rx={5}
              fill="#FFFFFF"
              fillOpacity={0.92}
              stroke={verticalHighlighted ? '#1D4ED8' : '#D8E1EC'}
              strokeWidth={1}
            />
            <text
              x={cx + 10 + Math.max(32, sideA.length * 9 + 14) / 2}
              y={(cy + by) / 2 + 5}
              textAnchor="middle"
              fontSize={14}
              fontWeight={600}
              fill={verticalHighlighted ? '#1D4ED8' : '#0F172A'}
            >
              {sideA}
            </text>
          </g>
        )}

        {sideB && (
          <g>
            <rect
              x={(ax + cx) / 2 - Math.max(32, sideB.length * 9 + 14) / 2}
              y={ay + 12}
              width={Math.max(32, sideB.length * 9 + 14)}
              height={26}
              rx={5}
              fill="#FFFFFF"
              fillOpacity={0.92}
              stroke={horizontalHighlighted ? '#1D4ED8' : '#D8E1EC'}
              strokeWidth={1}
            />
            <text
              x={(ax + cx) / 2}
              y={ay + 30}
              textAnchor="middle"
              fontSize={14}
              fontWeight={600}
              fill={horizontalHighlighted ? '#1D4ED8' : '#0F172A'}
            >
              {sideB}
            </text>
          </g>
        )}

        {sideC && (
          <g>
            <rect
              x={hypLabelX - Math.max(32, sideC.length * 9 + 14) / 2}
              y={hypLabelY - 17}
              width={Math.max(32, sideC.length * 9 + 14)}
              height={26}
              rx={5}
              fill="#FFFFFF"
              fillOpacity={0.92}
              stroke={hypHighlighted ? '#1D4ED8' : '#D8E1EC'}
              strokeWidth={1}
            />
            <text
              x={hypLabelX}
              y={hypLabelY}
              textAnchor="middle"
              fontSize={14}
              fontWeight={600}
              fill={hypHighlighted ? '#1D4ED8' : '#0F172A'}
            >
              {sideC}
            </text>
          </g>
        )}

        {/* Interactive Notable Ratios Panel directly inside diagram */}
        {isNotable && (
          <g transform="translate(346, 28)">
            <rect
              x={0}
              y={0}
              width={192}
              height={214}
              rx={10}
              fill="#FFFFFF"
              stroke="#D8E1EC"
              strokeWidth={1.2}
            />
            <text
              x={16}
              y={28}
              fontSize={14}
              fontWeight={700}
              fill="#1D4ED8"
            >
              Razões para {notable.angle}°
            </text>
            <line
              x1={16}
              y1={40}
              x2={176}
              y2={40}
              stroke="#E2E8F0"
              strokeWidth={1}
            />

            {/* sen */}
            <text
              x={20}
              y={74}
              fontSize={14}
              fontWeight={600}
              fill="#475569"
            >
              sen {notable.angle}° =
            </text>
            <SvgFraction
              x={128}
              y={70}
              num={notable.sinNum}
              den={notable.sinDen}
              color="#0F172A"
            />

            {/* cos */}
            <text
              x={20}
              y={130}
              fontSize={14}
              fontWeight={600}
              fill="#475569"
            >
              cos {notable.angle}° =
            </text>
            <SvgFraction
              x={128}
              y={126}
              num={notable.cosNum}
              den={notable.cosDen}
              color="#0F172A"
            />

            {/* tan */}
            <text
              x={20}
              y={184}
              fontSize={14}
              fontWeight={600}
              fill="#475569"
            >
              tg {notable.angle}° =
            </text>
            {notable.tanNum && notable.tanDen ? (
              <SvgFraction
                x={128}
                y={180}
                num={notable.tanNum}
                den={notable.tanDen}
                color="#1D4ED8"
              />
            ) : (
              <text
                x={128}
                y={184}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill="#1D4ED8"
              >
                {notable.tanVal}
              </text>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

export function ObliqueTriangleDiagram({
  diagram,
}: {
  diagram: ObliqueTriangleSpec;
}) {
  // Vertices: A (top), B (bottom-left), C (bottom-right)
  // sides[0] opposite A (bottom BC), sides[1] opposite B (right AC), sides[2] opposite C (left AB)
  const ax = 210;
  const ay = 46;
  const bx = 76;
  const by = 218;
  const cx = 408;
  const cy = 218;

  const sideA = cleanSvgText(diagram.sides[0]);
  const sideB = cleanSvgText(diagram.sides[1]);
  const sideC = cleanSvgText(diagram.sides[2]);

  const angA = cleanSvgText(diagram.angles[0]);
  const angB = cleanSvgText(diagram.angles[1]);
  const angC = cleanSvgText(diagram.angles[2]);

  // Helper to compute angle arc at vertex V between points P1 and P2
  const makeAngleArc = (
    vx: number,
    vy: number,
    p1x: number,
    p1y: number,
    p2x: number,
    p2y: number,
    r: number,
  ) => {
    const a1 = Math.atan2(p1y - vy, p1x - vx);
    const a2 = Math.atan2(p2y - vy, p2x - vx);
    const sx = vx + r * Math.cos(a1);
    const sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2);
    const ey = vy + r * Math.sin(a2);

    // Ensure shortest interior sweep
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweepFlag = diff >= 0 ? 1 : 0;
    const midAngle = a1 + diff / 2;
    const lx = vx + (r + 22) * Math.cos(midAngle);
    const ly = vy + (r + 22) * Math.sin(midAngle) + 5;

    return {
      path: `M ${sx},${sy} A ${r} ${r} 0 0 ${sweepFlag} ${ex},${ey}`,
      sector: `M ${vx},${vy} L ${sx},${sy} A ${r} ${r} 0 0 ${sweepFlag} ${ex},${ey} Z`,
      lx,
      ly,
    };
  };

  const arcA = makeAngleArc(ax, ay, bx, by, cx, cy, 30);
  const arcB = makeAngleArc(bx, by, ax, ay, cx, cy, 34);
  const arcC = makeAngleArc(cx, cy, ax, ay, bx, by, 34);

  return (
    <svg
      viewBox="0 0 480 268"
      className="h-auto w-full rounded-lg bg-[#F8FAFC]"
      role="img"
      aria-label="Diagrama de triângulo qualquer"
    >
      <defs>
        <pattern
          id="oblique-draft-grid"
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

      <rect width={480} height={268} fill="url(#oblique-draft-grid)" />

      <polygon
        points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
        fill="#FFFFFF"
        fillOpacity={0.85}
        stroke="#0F172A"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {angA && (
        <g>
          <path d={arcA.sector} fill="#1D4ED8" fillOpacity={0.12} />
          <path d={arcA.path} fill="none" stroke="#1D4ED8" strokeWidth={2} />
          <text
            x={arcA.lx}
            y={arcA.ly}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill="#1D4ED8"
          >
            {angA}
          </text>
        </g>
      )}

      {angB && (
        <g>
          <path d={arcB.sector} fill="#1D4ED8" fillOpacity={0.12} />
          <path d={arcB.path} fill="none" stroke="#1D4ED8" strokeWidth={2} />
          <text
            x={arcB.lx}
            y={arcB.ly}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill="#1D4ED8"
          >
            {angB}
          </text>
        </g>
      )}

      {angC && (
        <g>
          <path d={arcC.sector} fill="#1D4ED8" fillOpacity={0.12} />
          <path d={arcC.path} fill="none" stroke="#1D4ED8" strokeWidth={2} />
          <text
            x={arcC.lx}
            y={arcC.ly}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill="#1D4ED8"
          >
            {angC}
          </text>
        </g>
      )}

      <circle cx={ax} cy={ay} r={3.5} fill="#0F172A" />
      <circle cx={bx} cy={by} r={3.5} fill="#0F172A" />
      <circle cx={cx} cy={cy} r={3.5} fill="#0F172A" />

      {/* Side BC (sides[0], opposite A) */}
      {sideA && (
        <g>
          <rect
            x={(bx + cx) / 2 - Math.max(32, sideA.length * 9 + 14) / 2}
            y={by + 12}
            width={Math.max(32, sideA.length * 9 + 14)}
            height={26}
            rx={5}
            fill="#FFFFFF"
            stroke="#D8E1EC"
            strokeWidth={1}
          />
          <text
            x={(bx + cx) / 2}
            y={by + 30}
            textAnchor="middle"
            fontSize={14}
            fontWeight={600}
            fill="#0F172A"
          >
            {sideA}
          </text>
        </g>
      )}

      {/* Side AC (sides[1], opposite B) */}
      {sideB && (
        <g>
          <rect
            x={(ax + cx) / 2 + 12}
            y={(ay + cy) / 2 - 16}
            width={Math.max(32, sideB.length * 9 + 14)}
            height={26}
            rx={5}
            fill="#FFFFFF"
            stroke="#D8E1EC"
            strokeWidth={1}
          />
          <text
            x={(ax + cx) / 2 + 12 + Math.max(32, sideB.length * 9 + 14) / 2}
            y={(ay + cy) / 2 + 2}
            textAnchor="middle"
            fontSize={14}
            fontWeight={600}
            fill="#0F172A"
          >
            {sideB}
          </text>
        </g>
      )}

      {/* Side AB (sides[2], opposite C) */}
      {sideC && (
        <g>
          <rect
            x={(ax + bx) / 2 - Math.max(32, sideC.length * 9 + 14) - 12}
            y={(ay + by) / 2 - 16}
            width={Math.max(32, sideC.length * 9 + 14)}
            height={26}
            rx={5}
            fill="#FFFFFF"
            stroke="#D8E1EC"
            strokeWidth={1}
          />
          <text
            x={(ax + bx) / 2 - 12 - Math.max(32, sideC.length * 9 + 14) / 2}
            y={(ay + by) / 2 + 2}
            textAnchor="middle"
            fontSize={14}
            fontWeight={600}
            fill="#0F172A"
          >
            {sideC}
          </text>
        </g>
      )}
    </svg>
  );
}

export function TrigRelationsDiagram({
  diagram,
}: {
  diagram: TrigRelationsSpec;
}) {
  const cx = 165;
  const cy = 148;
  const r = 92;
  const theta = (38 * Math.PI) / 180;
  const px = cx + r * Math.cos(theta);
  const py = cy - r * Math.sin(theta);

  const angleText = cleanSvgText(diagram.angleLabel ?? 'θ');
  const sinText = cleanSvgText(diagram.sinLabel ?? 'sen θ');
  const cosText = cleanSvgText(diagram.cosLabel ?? 'cos θ');

  const arcR = 30;
  const arcX = cx + arcR * Math.cos(theta);
  const arcY = cy - arcR * Math.sin(theta);

  return (
    <svg
      viewBox="0 0 540 276"
      className="h-auto w-full rounded-lg bg-[#F8FAFC]"
      role="img"
      aria-label="Ciclo trigonométrico e relação fundamental sen² θ + cos² θ = 1"
    >
      <defs>
        <pattern
          id="unit-circle-grid"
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

      <rect width={540} height={276} fill="url(#unit-circle-grid)" />

      {/* Axes */}
      <line x1={42} y1={cy} x2={292} y2={cy} stroke="#94A3B8" strokeWidth={1.4} />
      <line x1={cx} y1={26} x2={cx} y2={260} stroke="#94A3B8" strokeWidth={1.4} />

      {/* Axis labels */}
      <text x={298} y={cy + 5} fontSize={13} fontWeight={600} fill="#475569">
        cos
      </text>
      <text x={cx + 6} y={24} fontSize={13} fontWeight={600} fill="#475569">
        sen
      </text>

      {/* Unit circle */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#FFFFFF"
        fillOpacity={0.75}
        stroke="#0F172A"
        strokeWidth={1.8}
      />

      {/* Right triangle inside unit circle */}
      <polygon
        points={`${cx},${cy} ${px},${cy} ${px},${py}`}
        fill="#EFF6FF"
        fillOpacity={0.75}
      />

      {/* Right-angle marker at projection on x-axis */}
      <polyline
        points={`${px - 10},${cy} ${px - 10},${cy - 10} ${px},${cy - 10}`}
        fill="none"
        stroke="#0F172A"
        strokeWidth={1.3}
      />

      {/* Angle arc */}
      <path
        d={`M ${cx + arcR},${cy} A ${arcR} ${arcR} 0 0 0 ${arcX},${arcY}`}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth={2}
      />
      <text
        x={cx + 41}
        y={cy - 12}
        fontSize={14}
        fontWeight={700}
        fill="#1D4ED8"
      >
        {angleText}
      </text>

      {/* cos segment */}
      <line
        x1={cx}
        y1={cy}
        x2={px}
        y2={cy}
        stroke="#1D4ED8"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* sin segment */}
      <line
        x1={px}
        y1={cy}
        x2={px}
        y2={py}
        stroke="#0F766E"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Hypotenuse (radius = 1) */}
      <line
        x1={cx}
        y1={cy}
        x2={px}
        y2={py}
        stroke="#0F172A"
        strokeWidth={2.4}
        strokeLinecap="round"
      />

      {/* Labels on segments */}
      <text
        x={(cx + px) / 2 - 4}
        y={(cy + py) / 2 - 9}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill="#0F172A"
      >
        1
      </text>

      <rect
        x={(cx + px) / 2 - 26}
        y={cy + 9}
        width={52}
        height={22}
        rx={4}
        fill="#FFFFFF"
        stroke="#BFDBFE"
        strokeWidth={1}
      />
      <text
        x={(cx + px) / 2}
        y={cy + 25}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill="#1D4ED8"
      >
        {cosText}
      </text>

      <rect
        x={px + 8}
        y={(cy + py) / 2 - 12}
        width={52}
        height={22}
        rx={4}
        fill="#FFFFFF"
        stroke="#99F6E4"
        strokeWidth={1}
      />
      <text
        x={px + 34}
        y={(cy + py) / 2 + 4}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill="#0F766E"
      >
        {sinText}
      </text>

      {/* Center and point P */}
      <circle cx={cx} cy={cy} r={3.5} fill="#0F172A" />
      <circle cx={px} cy={py} r={4.5} fill="#1D4ED8" stroke="#FFFFFF" strokeWidth={1.5} />
      <text x={px + 8} y={py - 8} fontSize={13} fontWeight={600} fill="#0F172A">
        P
      </text>

      {/* Right drafting summary panel */}
      <g transform="translate(332, 46)">
        <rect
          x={0}
          y={0}
          width={186}
          height={176}
          rx={10}
          fill="#FFFFFF"
          stroke="#D8E1EC"
          strokeWidth={1.2}
        />
        <text x={16} y={30} fontSize={14} fontWeight={700} fill="#0F172A">
          Relações no ciclo
        </text>
        <line x1={16} y1={42} x2={170} y2={42} stroke="#E2E8F0" strokeWidth={1} />

        <text x={16} y={68} fontSize={13} fontWeight={600} fill="#475569">
          Relação fundamental:
        </text>
        <text x={16} y={92} fontSize={14} fontWeight={700} fill="#1D4ED8">
          sen² {angleText} + cos² {angleText} = 1
        </text>

        <text x={16} y={128} fontSize={13} fontWeight={600} fill="#475569">
          Tangente:
        </text>
        <text x={16} y={152} fontSize={14} fontWeight={700} fill="#0F766E">
          tg {angleText} = sen {angleText} / cos {angleText}
        </text>
      </g>
    </svg>
  );
}
