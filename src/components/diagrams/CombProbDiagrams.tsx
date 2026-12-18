import type { DiagramSpec } from '@/types/math';
import { MathText } from '@/components/MathText';

type TreeDiagramSpec = Extract<DiagramSpec, { kind: 'tree-diagram' }>;
type SlotsDiagramSpec = Extract<DiagramSpec, { kind: 'slots-diagram' }>;
type VennDiagramSpec = Extract<DiagramSpec, { kind: 'venn-diagram' }>;
type ProbObjectsSpec = Extract<DiagramSpec, { kind: 'probability-objects' }>;

function cleanSvgText(raw: string): string {
  return raw
    .replace(/\$/g, '')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .trim();
}

interface TreeNode {
  id: string;
  label: string;
  levelIndex: number;
  y: number;
  children: TreeNode[];
  isTruncatedHint?: boolean;
}

function buildFullTree(levels: { label: string; branches: string[] }[]): {
  root: TreeNode;
  leafCount: number;
} {
  let leafCounter = 0;

  function build(levelIdx: number, prefix: string, label: string): TreeNode {
    if (levelIdx >= levels.length) {
      const y = leafCounter;
      leafCounter += 1;
      return { id: prefix, label, levelIndex: levelIdx, y, children: [] };
    }

    const branches = levels[levelIdx].branches;
    if (branches.length === 0) {
      const y = leafCounter;
      leafCounter += 1;
      return { id: prefix, label, levelIndex: levelIdx, y, children: [] };
    }

    const children = branches.map((b, i) =>
      build(levelIdx + 1, `${prefix}-${i}`, cleanSvgText(b)),
    );
    const avgY =
      children.reduce((sum, child) => sum + child.y, 0) / children.length;

    return {
      id: prefix,
      label,
      levelIndex: levelIdx,
      y: avgY,
      children,
    };
  }

  const root = build(0, 'root', 'Início');
  return { root, leafCount: Math.max(1, leafCounter) };
}

function buildRepresentativeTree(levels: { label: string; branches: string[] }[]): {
  root: TreeNode;
  leafCount: number;
} {
  let leafCounter = 0;

  function build(levelIdx: number, prefix: string, label: string, expand: boolean): TreeNode {
    if (levelIdx >= levels.length || !expand) {
      const y = leafCounter;
      leafCounter += 1;
      return {
        id: prefix,
        label,
        levelIndex: levelIdx,
        y,
        children: [],
        isTruncatedHint: !expand && levelIdx < levels.length,
      };
    }

    const branches = levels[levelIdx].branches;
    const capped = branches.slice(0, 6);
    const children = capped.map((b, i) =>
      build(levelIdx + 1, `${prefix}-${i}`, cleanSvgText(b), i === 0),
    );
    if (branches.length > 6) {
      const y = leafCounter;
      leafCounter += 1;
      children.push({
        id: `${prefix}-more`,
        label: `+${branches.length - 6} opções`,
        levelIndex: levelIdx + 1,
        y,
        children: [],
      });
    }

    const avgY =
      children.reduce((sum, child) => sum + child.y, 0) / Math.max(1, children.length);

    return {
      id: prefix,
      label,
      levelIndex: levelIdx,
      y: avgY,
      children,
    };
  }

  const root = build(0, 'root', 'Início', true);
  return { root, leafCount: Math.max(1, leafCounter) };
}

export function TreeDiagram({ diagram }: { diagram: TreeDiagramSpec }) {
  const levels = diagram.levels;
  if (levels.length === 0) {
    return null;
  }

  const totalCombinations = levels.reduce(
    (acc, lvl) => acc * Math.max(1, lvl.branches.length),
    1,
  );
  const useFull = totalCombinations <= 16;
  const { root, leafCount } = useFull
    ? buildFullTree(levels)
    : buildRepresentativeTree(levels);

  const depth = levels.length;
  const width = Math.max(500, 140 + depth * 150);
  const rowHeight = 36;
  const topPad = 56;
  const bottomPad = 24;
  const height = Math.max(180, topPad + leafCount * rowHeight + bottomPad);

  const colX = (levelIdx: number) => {
    const startX = 64;
    const endX = width - 86;
    if (depth === 0) return startX;
    return startX + (levelIdx / depth) * (endX - startX);
  };

  const mapY = (yIndex: number) => topPad + yIndex * rowHeight + rowHeight / 2;

  const edges: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  const nodes: { node: TreeNode; x: number; y: number }[] = [];

  function collect(node: TreeNode) {
    const x = colX(node.levelIndex);
    const y = mapY(node.y);
    nodes.push({ node, x, y });
    for (const child of node.children) {
      const cx = colX(child.levelIndex);
      const cy = mapY(child.y);
      edges.push({ x1: x, y1: y, x2: cx, y2: cy, key: `${node.id}->${child.id}` });
      collect(child);
    }
  }
  collect(root);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full min-w-[420px] rounded-lg bg-[#F8FAFC]"
        role="img"
        aria-label="Diagrama em árvore das possibilidades"
      >
        {/* Stage headers */}
        <text
          x={colX(0)}
          y={28}
          textAnchor="middle"
          fontSize={13}
          fontWeight={700}
          fill="#475569"
        >
          Início
        </text>
        {levels.map((lvl, idx) => (
          <text
            key={`${lvl.label}-${idx}`}
            x={colX(idx + 1)}
            y={28}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill="#0F766E"
          >
            {cleanSvgText(lvl.label)}
          </text>
        ))}

        <line
          x1={20}
          y1={42}
          x2={width - 20}
          y2={42}
          stroke="#E2E8F0"
          strokeWidth={1}
        />

        {/* Smooth cubic Bezier edges */}
        {edges.map((e) => {
          const midX = (e.x1 + e.x2) / 2;
          return (
            <path
              key={e.key}
              d={`M ${e.x1},${e.y1} C ${midX},${e.y1} ${midX},${e.y2} ${e.x2},${e.y2}`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth={1.8}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map(({ node, x, y }) => {
          if (node.levelIndex === 0) {
            return (
              <g key={node.id}>
                <circle
                  cx={x}
                  cy={y}
                  r={7}
                  fill="#0F766E"
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
              </g>
            );
          }

          const pillWidth = Math.max(46, Math.min(132, node.label.length * 8.2 + 20));
          const isLeaf = node.children.length === 0;

          return (
            <g key={node.id}>
              <rect
                x={x - pillWidth / 2}
                y={y - 13}
                width={pillWidth}
                height={26}
                rx={6}
                fill={isLeaf ? '#F0FDFA' : '#FFFFFF'}
                stroke={isLeaf ? '#0F766E' : '#CBD5E1'}
                strokeWidth={1.3}
              />
              <text
                x={x}
                y={y + 4.5}
                textAnchor="middle"
                fontSize={13}
                fontWeight={600}
                fill="#0F172A"
              >
                {node.label}
              </text>
              {node.isTruncatedHint && (
                <text
                  x={x + pillWidth / 2 + 8}
                  y={y + 4.5}
                  fontSize={13}
                  fontWeight={600}
                  fill="#64748B"
                >
                  ...
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SlotsDiagram({ diagram }: { diagram: SlotsDiagramSpec }) {
  const operator = diagram.operator ?? '×';

  return (
    <div
      className="rounded-lg bg-[#F8FAFC] px-4 py-5"
      role="img"
      aria-label="Diagrama de etapas e possibilidades de contagem"
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        {diagram.slots.map((slot, idx) => (
          <div key={`${slot.label}-${idx}`} className="flex items-center gap-3">
            <div className="flex min-w-[92px] flex-col items-center rounded-lg border border-[#D8E1EC] bg-[#FFFFFF] px-4 py-3">
              <span className="text-lg font-bold text-[#0F766E] tabular-nums">
                <MathText text={slot.count} />
              </span>
              <span className="mt-1.5 border-t border-dashed border-[#CBD5E1] pt-1.5 text-center text-sm font-medium text-[#475569]">
                <MathText text={slot.label} />
              </span>
            </div>

            {idx < diagram.slots.length - 1 && (
              <span
                className="text-lg font-bold text-[#0F172A]"
                aria-hidden="true"
              >
                {operator}
              </span>
            )}
          </div>
        ))}

        {diagram.result && (
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-[#0F172A]" aria-hidden="true">
              =
            </span>
            <div className="flex min-w-[84px] flex-col items-center rounded-lg border-2 border-[#0F766E] bg-[#F0FDFA] px-4 py-3">
              <span className="text-lg font-bold text-[#0F766E] tabular-nums">
                <MathText text={diagram.result} />
              </span>
              <span className="mt-1 text-sm font-medium text-[#0F766E]">
                Total
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function VennDiagram({ diagram }: { diagram: VennDiagramSpec }) {
  const labelA = cleanSvgText(diagram.labelA);
  const labelB = cleanSvgText(diagram.labelB);
  const onlyA = cleanSvgText(diagram.onlyA);
  const both = cleanSvgText(diagram.both);
  const onlyB = cleanSvgText(diagram.onlyB);
  const outside = diagram.outside ? cleanSvgText(diagram.outside) : undefined;

  return (
    <svg
      viewBox="0 0 480 272"
      className="h-auto w-full rounded-lg bg-[#F8FAFC]"
      role="img"
      aria-label={`Diagrama de Venn para os conjuntos ${labelA} e ${labelB}`}
    >
      {/* Universe rectangle U */}
      <rect
        x={20}
        y={16}
        width={440}
        height={240}
        rx={12}
        fill="#FFFFFF"
        stroke="#94A3B8"
        strokeWidth={1.6}
      />

      <rect
        x={32}
        y={26}
        width={30}
        height={24}
        rx={5}
        fill="#EDF2F7"
        stroke="#CBD5E1"
        strokeWidth={1}
      />
      <text
        x={47}
        y={43}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill="#0F172A"
      >
        U
      </text>

      {/* Set A */}
      <circle
        cx={184}
        cy={142}
        r={84}
        fill="#6D28D9"
        fillOpacity={0.09}
        stroke="#6D28D9"
        strokeWidth={2.2}
      />

      {/* Set B */}
      <circle
        cx={296}
        cy={142}
        r={84}
        fill="#0F766E"
        fillOpacity={0.09}
        stroke="#0F766E"
        strokeWidth={2.2}
      />

      {/* Set labels */}
      <text
        x={148}
        y={46}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill="#6D28D9"
      >
        {labelA}
      </text>
      <text
        x={332}
        y={46}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill="#0F766E"
      >
        {labelB}
      </text>

      {/* Region values */}
      <text
        x={136}
        y={148}
        textAnchor="middle"
        fontSize={17}
        fontWeight={700}
        fill="#0F172A"
      >
        {onlyA}
      </text>

      <rect
        x={216}
        y={127}
        width={48}
        height={30}
        rx={6}
        fill="#FFFFFF"
        fillOpacity={0.88}
      />
      <text
        x={240}
        y={148}
        textAnchor="middle"
        fontSize={17}
        fontWeight={700}
        fill="#0F172A"
      >
        {both}
      </text>

      <text
        x={344}
        y={148}
        textAnchor="middle"
        fontSize={17}
        fontWeight={700}
        fill="#0F172A"
      >
        {onlyB}
      </text>

      {outside && (
        <g>
          <rect
            x={376}
            y={214}
            width={72}
            height={30}
            rx={6}
            fill="#EDF2F7"
            stroke="#CBD5E1"
            strokeWidth={1}
          />
          <text
            x={412}
            y={234}
            textAnchor="middle"
            fontSize={14}
            fontWeight={600}
            fill="#475569"
          >
            {outside}
          </text>
        </g>
      )}
    </svg>
  );
}

const PIP_LAYOUTS: Record<number, [number, number][]> = {
  1: [[28, 28]],
  2: [
    [17, 17],
    [39, 39],
  ],
  3: [
    [16, 16],
    [28, 28],
    [40, 40],
  ],
  4: [
    [17, 17],
    [39, 17],
    [17, 39],
    [39, 39],
  ],
  5: [
    [16, 16],
    [40, 16],
    [28, 28],
    [16, 40],
    [40, 40],
  ],
  6: [
    [18, 15],
    [38, 15],
    [18, 28],
    [38, 28],
    [18, 41],
    [38, 41],
  ],
};

function resolveBallColors(rawColor?: string): {
  fill: string;
  stroke: string;
  text: string;
} {
  if (!rawColor) {
    return { fill: '#1D4ED8', stroke: '#1E40AF', text: '#FFFFFF' };
  }
  const c = rawColor.trim().toLowerCase();
  const named: Record<string, { fill: string; stroke: string; text: string }> = {
    azul: { fill: '#1D4ED8', stroke: '#1E3A8A', text: '#FFFFFF' },
    blue: { fill: '#1D4ED8', stroke: '#1E3A8A', text: '#FFFFFF' },
    vermelha: { fill: '#DC2626', stroke: '#991B1B', text: '#FFFFFF' },
    vermelho: { fill: '#DC2626', stroke: '#991B1B', text: '#FFFFFF' },
    red: { fill: '#DC2626', stroke: '#991B1B', text: '#FFFFFF' },
    verde: { fill: '#059669', stroke: '#065F46', text: '#FFFFFF' },
    green: { fill: '#059669', stroke: '#065F46', text: '#FFFFFF' },
    amarela: { fill: '#FACC15', stroke: '#CA8A04', text: '#0F172A' },
    amarelo: { fill: '#FACC15', stroke: '#CA8A04', text: '#0F172A' },
    yellow: { fill: '#FACC15', stroke: '#CA8A04', text: '#0F172A' },
    branca: { fill: '#FFFFFF', stroke: '#94A3B8', text: '#0F172A' },
    branco: { fill: '#FFFFFF', stroke: '#94A3B8', text: '#0F172A' },
    white: { fill: '#FFFFFF', stroke: '#94A3B8', text: '#0F172A' },
    preta: { fill: '#1E293B', stroke: '#0F172A', text: '#FFFFFF' },
    preto: { fill: '#1E293B', stroke: '#0F172A', text: '#FFFFFF' },
    black: { fill: '#1E293B', stroke: '#0F172A', text: '#FFFFFF' },
    roxa: { fill: '#6D28D9', stroke: '#4C1D95', text: '#FFFFFF' },
    roxo: { fill: '#6D28D9', stroke: '#4C1D95', text: '#FFFFFF' },
    purple: { fill: '#6D28D9', stroke: '#4C1D95', text: '#FFFFFF' },
    laranja: { fill: '#EA580C', stroke: '#9A3412', text: '#FFFFFF' },
    orange: { fill: '#EA580C', stroke: '#9A3412', text: '#FFFFFF' },
  };
  if (named[c]) return named[c];

  // Fallback for hex or custom CSS colors
  const lightHex = c === '#ffffff' || c === '#fff' || c === '#f8fafc';
  return {
    fill: rawColor,
    stroke: '#475569',
    text: lightHex ? '#0F172A' : '#FFFFFF',
  };
}

function parseCardVisual(label: string): {
  rank: string;
  suit: string;
  isRed: boolean;
} {
  const trimmed = label.trim();
  const suitMatch = trimmed.match(/[♠♥♦♣]/);
  if (suitMatch) {
    const suit = suitMatch[0];
    const rank = trimmed.replace(suit, '').trim() || suit;
    return {
      rank,
      suit,
      isRed: suit === '♥' || suit === '♦',
    };
  }
  const lower = trimmed.toLowerCase();
  if (lower.includes('copas')) {
    return { rank: trimmed.replace(/copas/i, '').trim() || '♥', suit: '♥', isRed: true };
  }
  if (lower.includes('ouros')) {
    return { rank: trimmed.replace(/ouros/i, '').trim() || '♦', suit: '♦', isRed: true };
  }
  if (lower.includes('espadas')) {
    return { rank: trimmed.replace(/espadas/i, '').trim() || '♠', suit: '♠', isRed: false };
  }
  if (lower.includes('paus')) {
    return { rank: trimmed.replace(/paus/i, '').trim() || '♣', suit: '♣', isRed: false };
  }
  return { rank: trimmed, suit: '', isRed: false };
}

export function ProbabilityObjectsDiagram({
  diagram,
}: {
  diagram: ProbObjectsSpec;
}) {
  const { mode, items } = diagram;

  if (mode === 'dice') {
    return (
      <div
        className="flex flex-wrap items-center justify-center gap-3.5 rounded-lg bg-[#F8FAFC] px-4 py-5"
        role="img"
        aria-label="Representação de faces de dado"
      >
        {items.map((item, idx) => {
          const match = item.label.match(/[1-6]/);
          const faceValue = match ? Number(match[0]) : null;
          const pips = faceValue ? PIP_LAYOUTS[faceValue] : null;
          const showSubLabel =
            item.label.trim().length > 1 && faceValue !== null;

          return (
            <div key={`${item.label}-${idx}`} className="flex flex-col items-center gap-1.5">
              <svg width={58} height={58} viewBox="0 0 56 56">
                <rect
                  x={3}
                  y={3}
                  width={50}
                  height={50}
                  rx={10}
                  fill={item.highlighted ? '#F5F3FF' : '#FFFFFF'}
                  stroke={item.highlighted ? '#6D28D9' : '#0F172A'}
                  strokeWidth={item.highlighted ? 2.5 : 1.6}
                />
                {pips ? (
                  pips.map(([px, py], pIdx) => (
                    <circle
                      key={pIdx}
                      cx={px}
                      cy={py}
                      r={4.2}
                      fill={item.highlighted ? '#6D28D9' : '#0F172A'}
                    />
                  ))
                ) : (
                  <text
                    x={28}
                    y={33}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={700}
                    fill={item.highlighted ? '#6D28D9' : '#0F172A'}
                  >
                    {cleanSvgText(item.label)}
                  </text>
                )}
              </svg>
              {showSubLabel && (
                <span className="text-sm font-medium text-[#475569]">
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (mode === 'coins') {
    return (
      <div
        className="flex flex-wrap items-center justify-center gap-4 rounded-lg bg-[#F8FAFC] px-4 py-5"
        role="img"
        aria-label="Representação de moedas"
      >
        {items.map((item, idx) => {
          const lower = item.label.trim().toLowerCase();
          const isCara = lower.startsWith('cara') || lower === 'c';
          const baseFill = item.highlighted
            ? '#F5F3FF'
            : isCara
              ? '#FFFBEB'
              : '#F1F5F9';
          const rimStroke = item.highlighted
            ? '#6D28D9'
            : isCara
              ? '#B45309'
              : '#475569';

          return (
            <svg
              key={`${item.label}-${idx}`}
              width={66}
              height={66}
              viewBox="0 0 64 64"
            >
              <circle
                cx={32}
                cy={32}
                r={28}
                fill={baseFill}
                stroke={rimStroke}
                strokeWidth={item.highlighted ? 2.6 : 1.8}
              />
              <circle
                cx={32}
                cy={32}
                r={22}
                fill="none"
                stroke={rimStroke}
                strokeWidth={1}
                strokeDasharray="3 2"
              />
              <text
                x={32}
                y={37}
                textAnchor="middle"
                fontSize={item.label.length > 5 ? 12 : 14}
                fontWeight={700}
                fill="#0F172A"
              >
                {cleanSvgText(item.label)}
              </text>
            </svg>
          );
        })}
      </div>
    );
  }

  if (mode === 'urn') {
    return (
      <div
        className="flex justify-center rounded-lg bg-[#F8FAFC] px-4 py-5"
        role="img"
        aria-label="Representação de bolas em urna"
      >
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-3 rounded-b-2xl rounded-t-md border-2 border-t-0 border-[#64748B] bg-[#FFFFFF] px-6 py-4">
          {items.map((item, idx) => {
            const palette = resolveBallColors(item.color);
            return (
              <svg
                key={`${item.label}-${idx}`}
                width={54}
                height={54}
                viewBox="0 0 54 54"
              >
                {item.highlighted && (
                  <circle
                    cx={27}
                    cy={27}
                    r={25}
                    fill="none"
                    stroke="#6D28D9"
                    strokeWidth={2.4}
                    strokeDasharray="4 2"
                  />
                )}
                <circle
                  cx={27}
                  cy={27}
                  r={20}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth={1.6}
                />
                {/* Specular highlight crescent */}
                <path
                  d="M 16,20 A 13 13 0 0 1 27,12"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity={0.55}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
                <text
                  x={27}
                  y={32}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={700}
                  fill={palette.text}
                >
                  {cleanSvgText(item.label)}
                </text>
              </svg>
            );
          })}
        </div>
      </div>
    );
  }

  // mode === 'cards'
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-3.5 rounded-lg bg-[#F8FAFC] px-4 py-5"
      role="img"
      aria-label="Representação de cartas de baralho"
    >
      {items.map((item, idx) => {
        const { rank, suit, isRed } = parseCardVisual(item.label);
        const ink = isRed ? '#BE123C' : '#0F172A';

        return (
          <svg
            key={`${item.label}-${idx}`}
            width={62}
            height={84}
            viewBox="0 0 62 84"
          >
            <rect
              x={3}
              y={3}
              width={56}
              height={78}
              rx={7}
              fill={item.highlighted ? '#F5F3FF' : '#FFFFFF'}
              stroke={item.highlighted ? '#6D28D9' : '#0F172A'}
              strokeWidth={item.highlighted ? 2.5 : 1.5}
            />
            <text
              x={10}
              y={20}
              fontSize={13}
              fontWeight={700}
              fill={ink}
            >
              {rank}
            </text>
            {suit ? (
              <text
                x={31}
                y={52}
                textAnchor="middle"
                fontSize={24}
                fill={ink}
              >
                {suit}
              </text>
            ) : (
              <text
                x={31}
                y={50}
                textAnchor="middle"
                fontSize={14}
                fontWeight={700}
                fill={ink}
              >
                {rank}
              </text>
            )}
          </svg>
        );
      })}
    </div>
  );
}
