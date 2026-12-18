import type { QuizAttempt, StudyState } from '@/types/math';

const STORAGE_KEY = 'matematica-na-pratica:study-state:v1';
const MAX_SEEN_SIGNATURES = 300;
const MAX_SEEN_TEMPLATE_IDS = 30;

function createEmptyState(): StudyState {
  return {
    studiedTopics: [],
    attempts: [],
    seenSignatures: [],
    seenTemplateIds: [],
  };
}

function normalizeState(raw: unknown): StudyState {
  if (!raw || typeof raw !== 'object') {
    return createEmptyState();
  }
  const obj = raw as Partial<StudyState>;
  return {
    studiedTopics: Array.isArray(obj.studiedTopics)
      ? obj.studiedTopics.filter((item): item is string => typeof item === 'string')
      : [],
    attempts: Array.isArray(obj.attempts) ? (obj.attempts as QuizAttempt[]) : [],
    seenSignatures: Array.isArray(obj.seenSignatures)
      ? obj.seenSignatures
          .filter((item): item is string => typeof item === 'string')
          .slice(-MAX_SEEN_SIGNATURES)
      : [],
    seenTemplateIds: Array.isArray(obj.seenTemplateIds)
      ? obj.seenTemplateIds
          .filter((item): item is string => typeof item === 'string')
          .slice(-MAX_SEEN_TEMPLATE_IDS)
      : [],
  };
}

function persistState(state: StudyState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors safely
  }
}

export function loadStudyState(): StudyState {
  if (typeof window === 'undefined') {
    return createEmptyState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createEmptyState();
  }
}

export function toggleTopicStudied(slug: string): StudyState {
  const state = loadStudyState();
  const exists = state.studiedTopics.includes(slug);
  const studiedTopics = exists
    ? state.studiedTopics.filter((item) => item !== slug)
    : [...state.studiedTopics, slug];
  const next: StudyState = {
    ...state,
    studiedTopics,
  };
  persistState(next);
  return next;
}

export function saveQuizAttempt(attempt: QuizAttempt): StudyState {
  const state = loadStudyState();
  const next: StudyState = {
    ...state,
    attempts: [attempt, ...state.attempts],
  };
  persistState(next);
  return next;
}

export function clearStudyHistory(): StudyState {
  const next = createEmptyState();
  persistState(next);
  return next;
}

export function recordSeenQuestions(
  signatures: string[],
  templateIds: string[],
): StudyState {
  const state = loadStudyState();

  const mergedSignatures = [...state.seenSignatures];
  for (const sig of signatures) {
    if (sig && !mergedSignatures.includes(sig)) {
      mergedSignatures.push(sig);
    }
  }

  const mergedTemplateIds = [...state.seenTemplateIds];
  for (const id of templateIds) {
    if (id) {
      const idx = mergedTemplateIds.indexOf(id);
      if (idx !== -1) {
        mergedTemplateIds.splice(idx, 1);
      }
      mergedTemplateIds.push(id);
    }
  }

  const next: StudyState = {
    ...state,
    seenSignatures: mergedSignatures.slice(-MAX_SEEN_SIGNATURES),
    seenTemplateIds: mergedTemplateIds.slice(-MAX_SEEN_TEMPLATE_IDS),
  };
  persistState(next);
  return next;
}
