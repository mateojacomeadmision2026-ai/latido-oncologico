import { createContext, useContext } from 'react'
import type {
  CaseId,
  CommitteeClassification,
  MicroscopeSlideId,
  SpatialLayerId,
} from '../types/content'
import type {
  ChapterProgressState,
  NotebookEntry,
  PersistedAppState,
  StorageHealth,
  UserPreferences,
} from '../types/state'

export interface AppStateContextValue {
  state: PersistedAppState
  storageHealth: StorageHealth
  storageNoticeDismissed: boolean
  dismissStorageNotice: () => void
  updatePreferences: (patch: Partial<UserPreferences>) => void
  getChapterProgress: (caseId: CaseId, chapterId: string) => ChapterProgressState
  setChapterStep: (
    caseId: CaseId,
    chapterId: string,
    stepIndex: number,
    unlockFindingIds?: string[]
  ) => void
  unlockFindings: (caseId: CaseId, findingIds: string[]) => void
  recordDialogueChoice: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    choiceId: string,
    memory?: { key: string; value: string }
  ) => void
  clearDialogueSelection: (
    caseId: CaseId,
    chapterId: string,
    stepId: string
  ) => void
  setEvidenceSortingAnswer: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    itemId: string,
    bucketId: string
  ) => void
  setEvidenceSortingVerified: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    verified: boolean
  ) => void
  resetEvidenceSorting: (
    caseId: CaseId,
    chapterId: string,
    stepId: string
  ) => void
  recordMicroscopeAnnotation: (
    slideId: MicroscopeSlideId,
    annotationId: string
  ) => void
  setMicroscopeMissionAnswer: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    optionId: string
  ) => void
  setCommitteeStatementDraft: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    statementId: string,
    status: CommitteeClassification,
    findingId: string,
    verified: boolean
  ) => void
  resetCommitteeStep: (
    caseId: CaseId,
    chapterId: string,
    stepId: string
  ) => void
  setTimelineAnswer: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    milestoneId: string,
    optionId: string
  ) => void
  resetTimelineStep: (
    caseId: CaseId,
    chapterId: string,
    stepId: string
  ) => void
  setCareGoalAnswer: (
    caseId: CaseId,
    chapterId: string,
    stepId: string,
    priorityId: string,
    optionId: string
  ) => void
  resetCareGoalsStep: (
    caseId: CaseId,
    chapterId: string,
    stepId: string
  ) => void
  completeChapter: (caseId: CaseId, chapterId: string) => void
  restartChapter: (caseId: CaseId, chapterId: string) => void
  markLessonReviewed: (lessonId: string) => void
  toggleLessonDeepened: (lessonId: string) => void
  answerLessonQuiz: (
    lessonId: string,
    optionId: string,
    isCorrect: boolean
  ) => void
  mark3DLayerExplored: (layerId: SpatialLayerId) => void
  markVocationExplored: (specialtyId: string) => void
  saveNotebookEntry: (input: {
    id?: string
    title: string
    promptOrigin?: string
    content: string
  }) => NotebookEntry
  deleteNotebookEntry: (id: string) => void
  resetAllProgress: () => void
}

export const AppStateContext = createContext<AppStateContextValue | null>(null)

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext)
  if (!ctx) {
    throw new Error('useAppState debe utilizarse dentro de AppStateProvider')
  }
  return ctx
}
