import { MODULES } from '@/lib/modules-meta';
import type {
  Difficulty,
  ModuleId,
  QuestionTemplate,
  QuizQuestion,
  Rng,
} from '@/types/math';

export function createRng(seed?: number): Rng {
  let state =
    seed !== undefined
      ? seed >>> 0
      : (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
  if (state === 0) state = 0x6d2b79f5;

  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const int = (min: number, max: number): number => {
    const lo = Math.ceil(min);
    const hi = Math.floor(max);
    if (hi < lo) return lo;
    return lo + Math.floor(next() * (hi - lo + 1));
  };

  const pick = <T,>(arr: readonly T[]): T => {
    if (arr.length === 0) {
      throw new Error('Cannot pick from an empty array');
    }
    return arr[Math.floor(next() * arr.length)];
  };

  const shuffle = <T,>(arr: readonly T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  };

  return { next, int, pick, shuffle };
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function simplifyFraction(num: number, den: number): [number, number] {
  if (den === 0) {
    throw new Error('Denominador não pode ser zero em simplifyFraction');
  }
  const sign = den < 0 ? -1 : 1;
  const n = Math.trunc(num) * sign;
  const d = Math.abs(Math.trunc(den));
  if (n === 0) return [0, 1];
  const divisor = gcd(n, d);
  return [n / divisor, d / divisor];
}

export function factorial(n: number): number {
  const k = Math.trunc(n);
  if (k < 0) {
    throw new Error('Fatorial indefinido para número negativo');
  }
  let res = 1;
  for (let i = 2; i <= k; i++) {
    res *= i;
  }
  return res;
}

export function arranjo(n: number, p: number): number {
  const total = Math.trunc(n);
  const pickCount = Math.trunc(p);
  if (pickCount < 0 || pickCount > total || total < 0) return 0;
  let res = 1;
  for (let i = 0; i < pickCount; i++) {
    res *= total - i;
  }
  return res;
}

export function combinacao(n: number, p: number): number {
  const total = Math.trunc(n);
  const pickCount = Math.trunc(p);
  if (pickCount < 0 || pickCount > total || total < 0) return 0;
  const k = Math.min(pickCount, total - pickCount);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (total - k + i)) / i;
  }
  return Math.round(res);
}

export function mean(values: readonly number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return sum / values.length;
}

export function median(values: readonly number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

export function mode(values: readonly number[]): number[] {
  if (values.length === 0) return [];
  const counts = new Map<number, number>();
  for (const v of values) {
    counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  let maxFreq = 0;
  for (const freq of counts.values()) {
    if (freq > maxFreq) maxFreq = freq;
  }
  if (maxFreq <= 1 && counts.size > 1) return [];
  const modes: number[] = [];
  for (const [val, freq] of counts.entries()) {
    if (freq === maxFreq) modes.push(val);
  }
  if (modes.length === counts.size && counts.size > 1) {
    return [];
  }
  return modes.sort((a, b) => a - b);
}

export function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function almostEqual(a: number, b: number, eps = 1e-6): boolean {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= eps;
}

export function validateQuestion(q: QuizQuestion): string[] {
  const errors: string[] = [];

  if (!q.id?.trim()) errors.push('id ausente');
  if (!q.signature?.trim()) errors.push('signature ausente');
  if (!q.templateId?.trim()) errors.push('templateId ausente');
  if (!q.topicSlug?.trim()) errors.push('topicSlug ausente');
  if (!q.topicTitle?.trim()) errors.push('topicTitle ausente');
  if (!q.statement?.trim()) errors.push('enunciado vazio');
  if (!q.shortExplanation?.trim()) errors.push('shortExplanation vazio');
  if (!q.tip?.trim()) errors.push('tip vazio');

  if (!Array.isArray(q.fullSteps) || q.fullSteps.length === 0) {
    errors.push('fullSteps deve ter ao menos um passo');
  } else if (q.fullSteps.some((step) => typeof step !== 'string' || !step.trim())) {
    errors.push('fullSteps contém passo vazio');
  }

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push('options deve ter exatamente 4 alternativas');
  } else {
    const trimmed = q.options.map((opt) => (typeof opt === 'string' ? opt.trim() : ''));
    if (trimmed.some((opt) => opt.length === 0)) {
      errors.push('há alternativa vazia em options');
    }
    if (new Set(trimmed).size !== 4) {
      errors.push('alternativas duplicadas em options');
    }
  }

  if (![0, 1, 2, 3].includes(q.correctIndex)) {
    errors.push('correctIndex inválido');
  }

  if (
    !Array.isArray(q.wrongOptionExplanations) ||
    q.wrongOptionExplanations.length !== 4
  ) {
    errors.push('wrongOptionExplanations deve ter 4 itens');
  } else {
    for (let i = 0; i < 4; i++) {
      if (i !== q.correctIndex) {
        const exp = q.wrongOptionExplanations[i];
        if (typeof exp !== 'string' || exp.trim().length === 0) {
          errors.push(`wrongOptionExplanations[${i}] está vazio para distrator`);
        }
      }
    }
  }

  if (q.optionValues !== undefined) {
    if (!Array.isArray(q.optionValues) || q.optionValues.length !== 4) {
      errors.push('optionValues deve ter 4 números');
    } else {
      for (let i = 0; i < 4; i++) {
        if (typeof q.optionValues[i] !== 'number' || !Number.isFinite(q.optionValues[i])) {
          errors.push(`optionValues[${i}] não é um número finito`);
        }
        for (let j = i + 1; j < 4; j++) {
          if (almostEqual(q.optionValues[i], q.optionValues[j], 1e-9)) {
            errors.push(`optionValues[${i}] e [${j}] são duplicados`);
          }
        }
      }
      if (
        q.expectedValue !== undefined &&
        Number.isFinite(q.expectedValue) &&
        !almostEqual(q.optionValues[q.correctIndex], q.expectedValue, 1e-3)
      ) {
        errors.push('optionValues[correctIndex] diverge de expectedValue');
      }
    }
  }

  if (q.expectedValue !== undefined && !Number.isFinite(q.expectedValue)) {
    errors.push('expectedValue não é finito');
  }

  return errors;
}

export function buildAndValidateQuestion(
  template: QuestionTemplate,
  rng: Rng,
): QuizQuestion | null {
  let raw;
  try {
    raw = template.generate(rng);
  } catch {
    return null;
  }

  if (!raw) return null;
  if (raw.verify) {
    try {
      if (raw.verify() === false) return null;
    } catch {
      return null;
    }
  }

  if (!Array.isArray(raw.distractors) || raw.distractors.length !== 3) {
    return null;
  }

  const entries = [
    {
      text: raw.correctOption,
      value: raw.correctValue,
      isCorrect: true,
      whyWrong: '',
    },
    ...raw.distractors.map((d) => ({
      text: d.text,
      value: d.value,
      isCorrect: false,
      whyWrong: d.whyWrong,
    })),
  ];

  // Validate any supplied numeric values are finite
  for (const entry of entries) {
    if (
      entry.value !== undefined &&
      (typeof entry.value !== 'number' || !Number.isFinite(entry.value))
    ) {
      return null;
    }
  }

  const allHaveValues = entries.every((e) => e.value !== undefined);
  const shuffled = rng.shuffle(entries);
  const correctIdx = shuffled.findIndex((e) => e.isCorrect);
  if (correctIdx < 0 || correctIdx > 3) return null;

  const question: QuizQuestion = {
    id: `${template.id}:${raw.signature}:${Math.floor(rng.next() * 1e6)}`,
    signature: raw.signature,
    templateId: template.id,
    moduleId: template.moduleId,
    topicSlug: template.topicSlug,
    topicTitle: template.topicTitle,
    difficulty: raw.difficulty ?? template.difficulty,
    statement: raw.statement,
    diagram: raw.diagram,
    options: [
      shuffled[0].text,
      shuffled[1].text,
      shuffled[2].text,
      shuffled[3].text,
    ],
    optionValues: allHaveValues
      ? [
          shuffled[0].value as number,
          shuffled[1].value as number,
          shuffled[2].value as number,
          shuffled[3].value as number,
        ]
      : undefined,
    correctIndex: correctIdx as 0 | 1 | 2 | 3,
    expectedValue: raw.expectedValue ?? raw.correctValue,
    shortExplanation: raw.shortExplanation,
    wrongOptionExplanations: [
      shuffled[0].whyWrong,
      shuffled[1].whyWrong,
      shuffled[2].whyWrong,
      shuffled[3].whyWrong,
    ],
    formula: raw.formula,
    fullSteps: raw.fullSteps,
    tip: raw.tip,
  };

  const errors = validateQuestion(question);
  if (errors.length > 0) {
    return null;
  }

  return question;
}

const MAX_RETRIES_PER_TEMPLATE = 25;

function pickPairFromTemplates(
  templates: QuestionTemplate[],
  seenTemplateIds: Set<string>,
  preferredDifficulties: Difficulty[],
  rng: Rng,
): QuestionTemplate[] {
  const unseen = templates.filter((t) => !seenTemplateIds.has(t.id));
  const seen = templates.filter((t) => seenTemplateIds.has(t.id));
  const orderedPool = [...rng.shuffle(unseen), ...rng.shuffle(seen)];

  if (orderedPool.length <= 2) return orderedPool;

  // Try to pick first template matching preferredDifficulty[0], second matching preferredDifficulty[1]
  // while preferring unseen templates first.
  const scoreTemplate = (t: QuestionTemplate, targetDiff: Difficulty): number => {
    let score = seenTemplateIds.has(t.id) ? 0 : 10;
    if (t.difficulty === targetDiff) score += 3;
    return score;
  };

  const firstCandidates = [...orderedPool].sort(
    (a, b) => scoreTemplate(b, preferredDifficulties[0]) - scoreTemplate(a, preferredDifficulties[0]),
  );
  const first = firstCandidates[0];
  const rest = orderedPool.filter((t) => t.id !== first.id);
  const secondCandidates = [...rest].sort(
    (a, b) =>
      scoreTemplate(b, preferredDifficulties[1]) -
      scoreTemplate(a, preferredDifficulties[1]) +
      (b.difficulty !== first.difficulty ? 1 : 0) -
      (a.difficulty !== first.difficulty ? 1 : 0),
  );
  const second = secondCandidates[0];

  // Return ordered candidates: chosen pair first, then remaining fallbacks
  const remaining = rest.filter((t) => t.id !== second.id);
  return [first, second, ...remaining];
}

export function generateQuiz(
  templatesByModule: Record<ModuleId, QuestionTemplate[]>,
  seenSignatures: string[],
  seenTemplateIds: string[],
  seed?: number,
): QuizQuestion[] {
  const rng = createRng(seed);
  const seenSigSet = new Set(seenSignatures);
  const seenTplSet = new Set(seenTemplateIds);
  const quizSigSet = new Set<string>();
  const quizQuestions: QuizQuestion[] = [];

  const difficultyPairs: [Difficulty, Difficulty][] = rng.shuffle([
    ['facil', 'medio'],
    ['facil', 'dificil'],
    ['medio', 'dificil'],
    ['facil', 'medio'],
    ['medio', 'facil'],
  ]);

  MODULES.forEach((mod, modIdx) => {
    const templates = templatesByModule[mod.id] ?? [];
    if (templates.length === 0) {
      throw new Error(`Nenhum template encontrado para o módulo ${mod.id}`);
    }

    const candidates = pickPairFromTemplates(
      templates,
      seenTplSet,
      difficultyPairs[modIdx % difficultyPairs.length],
      rng,
    );

    const usedTemplateIdsForModule = new Set<string>();
    const pickedForModule: QuizQuestion[] = [];

    for (const template of candidates) {
      if (pickedForModule.length >= 2) break;
      if (usedTemplateIdsForModule.has(template.id)) continue;

      let chosen: QuizQuestion | null = null;
      let fallbackValid: QuizQuestion | null = null;

      for (let attempt = 0; attempt < MAX_RETRIES_PER_TEMPLATE; attempt++) {
        const q = buildAndValidateQuestion(template, rng);
        if (!q) continue;
        if (quizSigSet.has(q.signature)) continue;

        if (!seenSigSet.has(q.signature)) {
          chosen = q;
          break;
        }
        if (!fallbackValid) {
          fallbackValid = q;
        }
      }

      const finalQ = chosen ?? fallbackValid;
      if (finalQ) {
        pickedForModule.push(finalQ);
        usedTemplateIdsForModule.add(template.id);
        quizSigSet.add(finalQ.signature);
      }
    }

    if (pickedForModule.length < 2) {
      throw new Error(
        `Não foi possível gerar 2 questões válidas distintas para o módulo ${mod.id}`,
      );
    }

    quizQuestions.push(...pickedForModule);
  });

  return rng.shuffle(quizQuestions);
}
