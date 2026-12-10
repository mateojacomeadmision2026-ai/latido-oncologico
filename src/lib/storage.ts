import type { CaseId } from '../types/content'
import {
  SAVE_FORMAT_VERSION,
  type CaseProgressState,
  type ChapterProgressState,
  type PersistedAppState,
  type StorageHealth,
} from '../types/state'

export const STORAGE_KEY = 'latido_oncologico_v1'

export function createEmptyChapterProgress(): ChapterProgressState {
  return {
    currentStepIndex: 0,
    maxStepReached: 0,
    completed: false,
    selectedDialogueChoices: {},
    exploredDialogueChoices: {},
    evidenceSortingAnswers: {},
    evidenceSortingVerified: {},
    microscopeMissionAnswers: {},
    committeeAnswers: {},
    timelineAnswers: {},
    careGoalsAnswers: {},
  }
}

export function createEmptyCaseProgress(initialFindings: string[] = []): CaseProgressState {
  return {
    unlockedFindingIds: [...initialFindings],
    completedChapterIds: [],
    rememberedDetails: {},
    chapters: {},
  }
}

export function createDefaultAppState(): PersistedAppState {
  return {
    version: SAVE_FORMAT_VERSION,
    preferences: {
      theme: 'ivory',
      fontScale: 'normal',
      reducedMotion: false,
    },
    activeSession: null,
    cases: {
      elena: createEmptyCaseProgress(['elena-nota-ingreso', 'elena-biopsia-aguja']),
      andres: createEmptyCaseProgress(['andres-consulta-inicial']),
      rosa: createEmptyCaseProgress(['rosa-historia-integral']),
    },
    reviewedLessonIds: [],
    deepenedLessonIds: [],
    lessonQuizAnswers: {},
    lab: {
      inspectedAnnotationsBySlide: {},
      explored3DLayers: [],
    },
    notebook: [],
    exploredVocationSpecialties: [],
  }
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function sanitizeCaseProgress(
  raw: unknown,
  fallbackFindings: string[]
): CaseProgressState {
  const base = createEmptyCaseProgress(fallbackFindings)
  if (!isPlainObject(raw)) return base

  const unlocked = Array.isArray(raw.unlockedFindingIds)
    ? Array.from(
        new Set([
          ...fallbackFindings,
          ...raw.unlockedFindingIds.filter((x): x is string => typeof x === 'string'),
        ])
      )
    : base.unlockedFindingIds

  const completed = Array.isArray(raw.completedChapterIds)
    ? raw.completedChapterIds.filter((x): x is string => typeof x === 'string')
    : []

  const rememberedDetails: Record<string, string> = {}
  if (isPlainObject(raw.rememberedDetails)) {
    for (const [k, v] of Object.entries(raw.rememberedDetails)) {
      if (typeof v === 'string') rememberedDetails[k] = v
    }
  }

  const chapters: Record<string, ChapterProgressState> = {}
  if (isPlainObject(raw.chapters)) {
    for (const [chId, chVal] of Object.entries(raw.chapters)) {
      if (!isPlainObject(chVal)) continue
      const emptyCh = createEmptyChapterProgress()
      chapters[chId] = {
        currentStepIndex:
          typeof chVal.currentStepIndex === 'number' && chVal.currentStepIndex >= 0
            ? Math.floor(chVal.currentStepIndex)
            : 0,
        maxStepReached:
          typeof chVal.maxStepReached === 'number' && chVal.maxStepReached >= 0
            ? Math.floor(chVal.maxStepReached)
            : 0,
        completed: Boolean(chVal.completed),
        selectedDialogueChoices: isPlainObject(chVal.selectedDialogueChoices)
          ? (chVal.selectedDialogueChoices as Record<string, string>)
          : emptyCh.selectedDialogueChoices,
        exploredDialogueChoices: isPlainObject(chVal.exploredDialogueChoices)
          ? (chVal.exploredDialogueChoices as Record<string, string[]>)
          : emptyCh.exploredDialogueChoices,
        evidenceSortingAnswers: isPlainObject(chVal.evidenceSortingAnswers)
          ? (chVal.evidenceSortingAnswers as Record<string, Record<string, string>>)
          : emptyCh.evidenceSortingAnswers,
        evidenceSortingVerified: isPlainObject(chVal.evidenceSortingVerified)
          ? (chVal.evidenceSortingVerified as Record<string, boolean>)
          : emptyCh.evidenceSortingVerified,
        microscopeMissionAnswers: isPlainObject(chVal.microscopeMissionAnswers)
          ? (chVal.microscopeMissionAnswers as Record<string, string>)
          : emptyCh.microscopeMissionAnswers,
        committeeAnswers: isPlainObject(chVal.committeeAnswers)
          ? (chVal.committeeAnswers as ChapterProgressState['committeeAnswers'])
          : emptyCh.committeeAnswers,
        timelineAnswers: isPlainObject(chVal.timelineAnswers)
          ? (chVal.timelineAnswers as Record<string, Record<string, string>>)
          : emptyCh.timelineAnswers,
        careGoalsAnswers: isPlainObject(chVal.careGoalsAnswers)
          ? (chVal.careGoalsAnswers as Record<string, Record<string, string>>)
          : emptyCh.careGoalsAnswers,
      }
    }
  }

  return {
    unlockedFindingIds: unlocked,
    completedChapterIds: completed,
    rememberedDetails,
    chapters,
  }
}

export function parseAndMigrateState(rawJson: string): {
  state: PersistedAppState
  recoveredFromCorrupt: boolean
} {
  const defaults = createDefaultAppState()
  try {
    const parsed: unknown = JSON.parse(rawJson)
    if (!isPlainObject(parsed)) {
      return { state: defaults, recoveredFromCorrupt: true }
    }

    // Validación de versión: si la versión no es número válido o estructura base está rota, recuperar
    if (typeof parsed.version !== 'number' || parsed.version < 1) {
      return { state: defaults, recoveredFromCorrupt: true }
    }

    const rawPrefs = isPlainObject(parsed.preferences) ? parsed.preferences : {}
    const theme =
      rawPrefs.theme === 'ivory' ||
      rawPrefs.theme === 'carbon' ||
      rawPrefs.theme === 'system'
        ? rawPrefs.theme
        : defaults.preferences.theme
    const fontScale =
      rawPrefs.fontScale === 'normal' || rawPrefs.fontScale === 'large'
        ? rawPrefs.fontScale
        : defaults.preferences.fontScale
    const reducedMotion =
      typeof rawPrefs.reducedMotion === 'boolean'
        ? rawPrefs.reducedMotion
        : defaults.preferences.reducedMotion

    let activeSession = defaults.activeSession
    if (isPlainObject(parsed.activeSession)) {
      const cid = parsed.activeSession.caseId
      const chId = parsed.activeSession.chapterId
      const sIdx = parsed.activeSession.stepIndex
      if (
        (cid === 'elena' || cid === 'andres' || cid === 'rosa') &&
        typeof chId === 'string' &&
        typeof sIdx === 'number' &&
        sIdx >= 0
      ) {
        activeSession = {
          caseId: cid,
          chapterId: chId,
          stepIndex: Math.floor(sIdx),
          updatedAt:
            typeof parsed.activeSession.updatedAt === 'string'
              ? parsed.activeSession.updatedAt
              : new Date().toISOString(),
        }
      }
    }

    const rawCases = isPlainObject(parsed.cases) ? parsed.cases : {}
    const cases: Record<CaseId, CaseProgressState> = {
      elena: sanitizeCaseProgress(rawCases.elena, [
        'elena-nota-ingreso',
        'elena-biopsia-aguja',
      ]),
      andres: sanitizeCaseProgress(rawCases.andres, ['andres-consulta-inicial']),
      rosa: sanitizeCaseProgress(rawCases.rosa, ['rosa-historia-integral']),
    }

    const notebook = Array.isArray(parsed.notebook)
      ? parsed.notebook
          .filter(isPlainObject)
          .filter(
            (n) =>
              typeof n.id === 'string' &&
              typeof n.title === 'string' &&
              typeof n.content === 'string'
          )
          .map((n) => ({
            id: String(n.id),
            title: String(n.title),
            promptOrigin:
              typeof n.promptOrigin === 'string' ? n.promptOrigin : undefined,
            content: String(n.content),
            createdAt:
              typeof n.createdAt === 'string'
                ? n.createdAt
                : new Date().toISOString(),
            updatedAt:
              typeof n.updatedAt === 'string'
                ? n.updatedAt
                : new Date().toISOString(),
          }))
      : []

    return {
      recoveredFromCorrupt: false,
      state: {
        version: SAVE_FORMAT_VERSION,
        preferences: { theme, fontScale, reducedMotion },
        activeSession,
        cases,
        reviewedLessonIds: Array.isArray(parsed.reviewedLessonIds)
          ? parsed.reviewedLessonIds.filter((x): x is string => typeof x === 'string')
          : [],
        deepenedLessonIds: Array.isArray(parsed.deepenedLessonIds)
          ? parsed.deepenedLessonIds.filter((x): x is string => typeof x === 'string')
          : [],
        lessonQuizAnswers: isPlainObject(parsed.lessonQuizAnswers)
          ? (parsed.lessonQuizAnswers as PersistedAppState['lessonQuizAnswers'])
          : {},
        lab: isPlainObject(parsed.lab)
          ? {
              inspectedAnnotationsBySlide: isPlainObject(
                parsed.lab.inspectedAnnotationsBySlide
              )
                ? (parsed.lab
                    .inspectedAnnotationsBySlide as PersistedAppState['lab']['inspectedAnnotationsBySlide'])
                : {},
              explored3DLayers: Array.isArray(parsed.lab.explored3DLayers)
                ? (parsed.lab
                    .explored3DLayers as PersistedAppState['lab']['explored3DLayers'])
                : [],
            }
          : defaults.lab,
        notebook,
        exploredVocationSpecialties: Array.isArray(
          parsed.exploredVocationSpecialties
        )
          ? parsed.exploredVocationSpecialties.filter(
              (x): x is string => typeof x === 'string'
            )
          : [],
      },
    }
  } catch {
    return { state: defaults, recoveredFromCorrupt: true }
  }
}

let memoryFallbackState: PersistedAppState | null = null

export function loadPersistedState(storage?: Storage | null): {
  state: PersistedAppState
  health: StorageHealth
} {
  try {
    const targetStorage =
      storage !== undefined
        ? storage
        : typeof window !== 'undefined'
          ? window.localStorage
          : null

    if (!targetStorage) {
      const state = memoryFallbackState ?? createDefaultAppState()
      memoryFallbackState = state
      return { state, health: 'storage-unavailable' }
    }

    // Comprobar acceso de lectura/escritura
    const probeKey = `${STORAGE_KEY}_probe`
    targetStorage.setItem(probeKey, '1')
    targetStorage.removeItem(probeKey)

    const raw = targetStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const fresh = createDefaultAppState()
      targetStorage.setItem(STORAGE_KEY, JSON.stringify(fresh))
      return { state: fresh, health: 'ok' }
    }

    const { state, recoveredFromCorrupt } = parseAndMigrateState(raw)
    if (recoveredFromCorrupt) {
      targetStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      return { state, health: 'recovered-from-corrupt' }
    }

    return { state, health: 'ok' }
  } catch {
    const state = memoryFallbackState ?? createDefaultAppState()
    memoryFallbackState = state
    return { state, health: 'storage-unavailable' }
  }
}

export function savePersistedState(
  state: PersistedAppState,
  storage?: Storage | null
): StorageHealth {
  memoryFallbackState = state
  try {
    const targetStorage =
      storage !== undefined
        ? storage
        : typeof window !== 'undefined'
          ? window.localStorage
          : null
    if (!targetStorage) return 'storage-unavailable'
    targetStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return 'ok'
  } catch {
    return 'storage-unavailable'
  }
}
