import type {
  CaseId,
  CommitteeClassification,
  MicroscopeSlideId,
  SpatialLayerId,
} from './content'

export const SAVE_FORMAT_VERSION = 1 as const

export type ThemePreference = 'ivory' | 'carbon' | 'system'
export type FontScalePreference = 'normal' | 'large'

export type StorageHealth =
  | 'ok'
  | 'recovered-from-corrupt'
  | 'storage-unavailable'

export interface UserPreferences {
  theme: ThemePreference
  fontScale: FontScalePreference
  reducedMotion: boolean
}

export interface ActiveSessionPointer {
  caseId: CaseId
  chapterId: string
  stepIndex: number
  updatedAt: string
}

export interface CommitteeAnswerRecord {
  status: CommitteeClassification
  findingId: string
  verified: boolean
}

export interface ChapterProgressState {
  currentStepIndex: number
  maxStepReached: number
  completed: boolean
  /** Pilihan actual por stepId de diálogo */
  selectedDialogueChoices: Record<string, string>
  /** Todos los enfoques explorados por stepId de diálogo */
  exploredDialogueChoices: Record<string, string[]>
  /** Clasificaciones de hallazgos por stepId -> itemId -> bucketId */
  evidenceSortingAnswers: Record<string, Record<string, string>>
  evidenceSortingVerified: Record<string, boolean>
  /** Respuestas en misión de microscopio por stepId -> optionId */
  microscopeMissionAnswers: Record<string, string>
  /** Respuestas en comité de tumores por stepId -> statementId */
  committeeAnswers: Record<string, Record<string, CommitteeAnswerRecord>>
  /** Respuestas en línea de tiempo por stepId -> milestoneId -> optionId */
  timelineAnswers: Record<string, Record<string, string>>
  /** Respuestas en objetivos del cuidado por stepId -> priorityId -> optionId */
  careGoalsAnswers: Record<string, Record<string, string>>
}

export interface CaseProgressState {
  unlockedFindingIds: string[]
  completedChapterIds: string[]
  rememberedDetails: Record<string, string>
  chapters: Record<string, ChapterProgressState>
}

export interface NotebookEntry {
  id: string
  title: string
  promptOrigin?: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface LessonAnswerState {
  selectedOptionId: string
  isCorrect: boolean
  answeredAt: string
}

export interface LabProgressState {
  inspectedAnnotationsBySlide: Partial<Record<MicroscopeSlideId, string[]>>
  explored3DLayers: SpatialLayerId[]
}

export interface PersistedAppState {
  version: typeof SAVE_FORMAT_VERSION
  preferences: UserPreferences
  activeSession: ActiveSessionPointer | null
  cases: Record<CaseId, CaseProgressState>
  reviewedLessonIds: string[]
  deepenedLessonIds: string[]
  lessonQuizAnswers: Record<string, LessonAnswerState>
  lab: LabProgressState
  notebook: NotebookEntry[]
  exploredVocationSpecialties: string[]
}
