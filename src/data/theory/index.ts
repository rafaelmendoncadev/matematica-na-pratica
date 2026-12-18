import { combinatoriaTopics } from '@/data/theory/combinatoria';
import { estatisticaTopics } from '@/data/theory/estatistica';
import { geometriaTopics } from '@/data/theory/geometria';
import { probabilidadeTopics } from '@/data/theory/probabilidade';
import { trigonometriaTopics } from '@/data/theory/trigonometria';
import type { ModuleId, TopicContent } from '@/types/math';

export const TOPICS: TopicContent[] = [
  ...trigonometriaTopics,
  ...combinatoriaTopics,
  ...probabilidadeTopics,
  ...geometriaTopics,
  ...estatisticaTopics,
];

export const TOPICS_BY_SLUG: Record<string, TopicContent> = Object.fromEntries(
  TOPICS.map((topic) => [topic.slug, topic]),
);

export function getTopicBySlug(slug: string): TopicContent | undefined {
  return TOPICS_BY_SLUG[slug];
}

export function getAllTopics(): TopicContent[] {
  return TOPICS;
}

export function getTopicsByModule(moduleId: ModuleId): TopicContent[] {
  return TOPICS.filter((topic) => topic.moduleId === moduleId);
}
