import { combinatoriaTemplates } from '@/data/quiz/combinatoria';
import { estatisticaTemplates } from '@/data/quiz/estatistica';
import { geometriaTemplates } from '@/data/quiz/geometria';
import { probabilidadeTemplates } from '@/data/quiz/probabilidade';
import { trigonometriaTemplates } from '@/data/quiz/trigonometria';
import type { ModuleId, QuestionTemplate } from '@/types/math';

export const TEMPLATES_BY_MODULE: Record<ModuleId, QuestionTemplate[]> = {
  trigonometria: trigonometriaTemplates,
  combinatoria: combinatoriaTemplates,
  probabilidade: probabilidadeTemplates,
  'geometria-espacial': geometriaTemplates,
  estatistica: estatisticaTemplates,
};

export const ALL_TEMPLATES: QuestionTemplate[] = [
  ...trigonometriaTemplates,
  ...combinatoriaTemplates,
  ...probabilidadeTemplates,
  ...geometriaTemplates,
  ...estatisticaTemplates,
];
