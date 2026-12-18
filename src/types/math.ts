export type ModuleId =
  | 'trigonometria'
  | 'combinatoria'
  | 'probabilidade'
  | 'geometria-espacial'
  | 'estatistica';

export type Difficulty = 'facil' | 'medio' | 'dificil';

export interface ModuleMeta {
  id: ModuleId;
  title: string;
  shortTitle: string;
  accent: string;
  accentSoft: string;
  description: string;
  topicSlugs: string[];
}

export interface FormulaItem {
  label: string;
  latex: string;
  variables: { symbol: string; meaning: string }[];
}

export type DiagramSpec =
  | {
      kind: 'right-triangle';
      a: string;
      b: string;
      c: string;
      angleLabel?: string;
      anglePos?: 'bottom-left' | 'top-right';
      highlight?: ('opposite' | 'adjacent' | 'hypotenuse')[];
      caption?: string;
      interactiveNotable?: boolean;
    }
  | {
      kind: 'oblique-triangle';
      sides: [string, string, string];
      angles: [string, string, string];
      caption?: string;
    }
  | {
      kind: 'trig-relations';
      angleLabel?: string;
      sinLabel?: string;
      cosLabel?: string;
      caption?: string;
    }
  | {
      kind: 'tree-diagram';
      levels: { label: string; branches: string[] }[];
      caption?: string;
    }
  | {
      kind: 'slots-diagram';
      slots: { label: string; count: string }[];
      operator?: '×' | '+';
      result?: string;
      caption?: string;
    }
  | {
      kind: 'venn-diagram';
      labelA: string;
      labelB: string;
      onlyA: string;
      both: string;
      onlyB: string;
      outside?: string;
      caption?: string;
    }
  | {
      kind: 'probability-objects';
      mode: 'dice' | 'coins' | 'urn' | 'cards';
      items: { label: string; color?: string; highlighted?: boolean }[];
      caption?: string;
    }
  | {
      kind: 'solid-3d';
      shape:
        | 'prism-rect'
        | 'prism-tri'
        | 'cylinder'
        | 'pyramid-square'
        | 'cone'
        | 'frustum-pyramid'
        | 'frustum-cone';
      labels: Record<string, string>;
      interactiveParts?: boolean;
      caption?: string;
    }
  | {
      kind: 'bar-chart';
      title?: string;
      data: { label: string; value: number; highlight?: boolean }[];
      unit?: string;
      yLabel?: string;
      horizontal?: boolean;
      caption?: string;
      allowTogglePie?: boolean;
    }
  | {
      kind: 'pie-chart';
      title?: string;
      data: { label: string; value: number }[];
      showPercent?: boolean;
      caption?: string;
    }
  | {
      kind: 'line-chart';
      title?: string;
      data: { label: string; value: number }[];
      unit?: string;
      yLabel?: string;
      caption?: string;
    }
  | {
      kind: 'data-table';
      title?: string;
      headers: string[];
      rows: string[][];
      caption?: string;
    }
  | {
      kind: 'ordered-strip';
      values: (number | string)[];
      highlightIndices?: number[];
      label?: string;
      caption?: string;
    };

export interface TheorySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formulas?: FormulaItem[];
  diagram?: DiagramSpec;
  tip?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  statement: string;
  givenData: string[];
  formula: { label: string; latex: string };
  steps: string[];
  finalResult: string;
  reasoning: string;
  diagram?: DiagramSpec;
}

export interface PracticeExercise {
  id: string;
  statement: string;
  hint?: string;
  answer: string;
  solutionSteps: string[];
  diagram?: DiagramSpec;
}

export interface TopicContent {
  slug: string;
  moduleId: ModuleId;
  title: string;
  summary: string;
  sections: TheorySection[];
  mainDiagram: DiagramSpec;
  examples: WorkedExample[];
  exercises: PracticeExercise[];
}

export interface Rng {
  next(): number;
  int(min: number, max: number): number;
  pick<T>(arr: readonly T[]): T;
  shuffle<T>(arr: readonly T[]): T[];
}

export interface QuizQuestion {
  id: string;
  signature: string;
  templateId: string;
  moduleId: ModuleId;
  topicSlug: string;
  topicTitle: string;
  difficulty: Difficulty;
  statement: string;
  diagram?: DiagramSpec;
  options: [string, string, string, string];
  optionValues?: [number, number, number, number];
  correctIndex: 0 | 1 | 2 | 3;
  expectedValue?: number;
  shortExplanation: string;
  wrongOptionExplanations: [string, string, string, string];
  formula?: { label: string; latex: string };
  fullSteps: string[];
  tip: string;
}

export interface RawGeneratedQuestion {
  signature: string;
  difficulty?: Difficulty;
  statement: string;
  diagram?: DiagramSpec;
  correctOption: string;
  correctValue?: number;
  distractors: [
    { text: string; value?: number; whyWrong: string },
    { text: string; value?: number; whyWrong: string },
    { text: string; value?: number; whyWrong: string },
  ];
  expectedValue?: number;
  shortExplanation: string;
  formula?: { label: string; latex: string };
  fullSteps: string[];
  tip: string;
  verify?: () => boolean;
}

export interface QuestionTemplate {
  id: string;
  moduleId: ModuleId;
  topicSlug: string;
  topicTitle: string;
  difficulty: Difficulty;
  generate: (rng: Rng) => RawGeneratedQuestion;
}

export interface QuizAnswerRecord {
  questionId: string;
  moduleId: ModuleId;
  topicSlug: string;
  topicTitle: string;
  selectedIndex: 0 | 1 | 2 | 3;
  correctIndex: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  statement: string;
}

export interface QuizAttempt {
  id: string;
  completedAt: string;
  durationSeconds: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  percentage: number;
  byModule: Record<ModuleId, { correct: number; total: number }>;
  missedTopics: {
    moduleId: ModuleId;
    topicSlug: string;
    topicTitle: string;
    count: number;
  }[];
  answers: QuizAnswerRecord[];
}

export interface StudyState {
  studiedTopics: string[];
  attempts: QuizAttempt[];
  seenSignatures: string[];
  seenTemplateIds: string[];
}
