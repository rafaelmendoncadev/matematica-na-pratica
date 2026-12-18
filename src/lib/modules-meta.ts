import type { ModuleId, ModuleMeta } from '@/types/math';

export const TOTAL_TOPICS = 14;

export const MODULES: ModuleMeta[] = [
  {
    id: 'trigonometria',
    title: 'Trigonometria',
    shortTitle: 'Trigonometria',
    accent: '#1D4ED8',
    accentSoft: '#EFF6FF',
    description:
      'Razões no triângulo retângulo, ângulos notáveis, leis dos senos e cossenos e relações fundamentais.',
    topicSlugs: [
      'razoes-trigonometricas',
      'lei-dos-senos-e-cossenos',
      'relacoes-trigonometricas',
    ],
  },
  {
    id: 'combinatoria',
    title: 'Análise Combinatória',
    shortTitle: 'Combinatória',
    accent: '#0F766E',
    accentSoft: '#F0FDFA',
    description:
      'Princípio fundamental da contagem, permutações, arranjos e combinações em situações práticas.',
    topicSlugs: [
      'principio-fundamental-da-contagem',
      'permutacao',
      'arranjo',
      'combinacao',
    ],
  },
  {
    id: 'probabilidade',
    title: 'Probabilidade',
    shortTitle: 'Probabilidade',
    accent: '#6D28D9',
    accentSoft: '#F5F3FF',
    description:
      'Espaço amostral, eventos, probabilidade da união, eventos independentes e probabilidade condicional.',
    topicSlugs: ['espaco-amostral-e-eventos', 'probabilidades'],
  },
  {
    id: 'geometria-espacial',
    title: 'Geometria Espacial',
    shortTitle: 'Geometria Espacial',
    accent: '#B45309',
    accentSoft: '#FFFBEB',
    description:
      'Áreas e volumes de prismas, cilindros, pirâmides, cones e troncos de pirâmide e de cone.',
    topicSlugs: ['prisma-e-cilindro', 'piramide-e-cone', 'troncos'],
  },
  {
    id: 'estatistica',
    title: 'Estatística',
    shortTitle: 'Estatística',
    accent: '#0369A1',
    accentSoft: '#F0F9FF',
    description:
      'Leitura e interpretação de gráficos e tabelas e cálculo de média, mediana e moda.',
    topicSlugs: ['graficos-e-tabelas', 'medidas-de-tendencia-central'],
  },
];

export const MODULES_MAP: Record<ModuleId, ModuleMeta> = {
  trigonometria: MODULES[0],
  combinatoria: MODULES[1],
  probabilidade: MODULES[2],
  'geometria-espacial': MODULES[3],
  estatistica: MODULES[4],
};
