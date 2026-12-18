import type { DiagramSpec } from '@/types/math';
import { MathText } from '@/components/MathText';
import {
  ObliqueTriangleDiagram,
  RightTriangleDiagram,
  TrigRelationsDiagram,
} from '@/components/diagrams/TrigDiagrams';
import {
  ProbabilityObjectsDiagram,
  SlotsDiagram,
  TreeDiagram,
  VennDiagram,
} from '@/components/diagrams/CombProbDiagrams';
import { Solid3DDiagram } from '@/components/diagrams/GeoDiagrams';
import {
  BarChartDiagram,
  DataTableDiagram,
  LineChartDiagram,
  OrderedStripDiagram,
  PieChartDiagram,
} from '@/components/diagrams/StatDiagrams';

interface DiagramRendererProps {
  diagram: DiagramSpec;
  className?: string;
}

function renderDiagramBody(diagram: DiagramSpec) {
  switch (diagram.kind) {
    case 'right-triangle':
      return <RightTriangleDiagram diagram={diagram} />;
    case 'oblique-triangle':
      return <ObliqueTriangleDiagram diagram={diagram} />;
    case 'trig-relations':
      return <TrigRelationsDiagram diagram={diagram} />;
    case 'tree-diagram':
      return <TreeDiagram diagram={diagram} />;
    case 'slots-diagram':
      return <SlotsDiagram diagram={diagram} />;
    case 'venn-diagram':
      return <VennDiagram diagram={diagram} />;
    case 'probability-objects':
      return <ProbabilityObjectsDiagram diagram={diagram} />;
    case 'solid-3d':
      return <Solid3DDiagram diagram={diagram} />;
    case 'bar-chart':
      return <BarChartDiagram diagram={diagram} />;
    case 'pie-chart':
      return <PieChartDiagram diagram={diagram} />;
    case 'line-chart':
      return <LineChartDiagram diagram={diagram} />;
    case 'data-table':
      return <DataTableDiagram diagram={diagram} />;
    case 'ordered-strip':
      return <OrderedStripDiagram diagram={diagram} />;
    default: {
      const exhaustiveCheck: never = diagram;
      return exhaustiveCheck;
    }
  }
}

export function DiagramRenderer({ diagram, className }: DiagramRendererProps) {
  return (
    <figure
      className={
        className
          ? `rounded-xl border border-[#D8E1EC] bg-[#FFFFFF] p-4 ${className}`
          : 'rounded-xl border border-[#D8E1EC] bg-[#FFFFFF] p-4'
      }
    >
      {renderDiagramBody(diagram)}

      {diagram.caption && (
        <figcaption className="mt-3 border-t border-[#EDF2F7] pt-2.5 text-center text-sm text-[#475569]">
          <MathText text={diagram.caption} />
        </figcaption>
      )}
    </figure>
  );
}
