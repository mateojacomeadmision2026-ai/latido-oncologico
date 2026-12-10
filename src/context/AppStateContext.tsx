import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  createDefaultAppState,
  createEmptyChapterProgress,
  loadPersistedState,
  savePersistedState,
} from '../lib/storage'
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
  UserPreferences,
} from '../types/state'
import { AppStateContext, type AppStateContextValue } from './useAppState'

export function AppStateProvider({ children }: { children: ReactNode }) {
  const initialLoad = useMemo(() => loadPersistedState(), [])
  const [state, setState] = useState<PersistedAppState>(initialLoad.state)
  const storageHealth = initialLoad.health
  const [storageNoticeDismissed, setStorageNoticeDismissed] = useState(false)

  // Aplicar tema, escala tipográfica y preferencia de movimiento al DOM
  useEffect(() => {
    const root = document.documentElement
    const resolveSystemDark = () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches

    const effectiveTheme =
      state.preferences.theme === 'system'
        ? resolveSystemDark()
          ? 'carbon'
          : 'ivory'
        : state.preferences.theme

    root.setAttribute('data-theme', effectiveTheme)
    root.setAttribute('data-font-scale', state.preferences.fontScale)
    root.setAttribute(
      'data-reduced-motion',
      state.preferences.reducedMotion ? 'true' : 'false'
    )

    if (
      state.preferences.theme === 'system' &&
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function'
    ) {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = (e: MediaQueryListEvent) => {
        root.setAttribute('data-theme', e.matches ? 'carbon' : 'ivory')
      }
      mql.addEventListener('change', handler)
      return () => mql.removeEventListener('change', handler)
    }
  }, [state.preferences])

  // Guardar estado automáticamente ante cambios
  useEffect(() => {
    savePersistedState(state)
  }, [state])

  const getChapterProgress = useCallback(
    (caseId: CaseId, chapterId: string): ChapterProgressState => {
      return (
        state.cases[caseId]?.chapters[chapterId] ?? createEmptyChapterProgress()
      )
    },
    [state.cases]
  )

  const updateChapter = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      updater: (prev: ChapterProgressState) => ChapterProgressState,
      extra?: {
        unlockFindingIds?: string[]
        rememberedDetail?: { key: string; value: string }
        markChapterCompleted?: boolean
        updateActiveSessionStep?: number
      }
    ) => {
      setState((prev) => {
        const prevCase = prev.cases[caseId]
        const prevCh =
          prevCase.chapters[chapterId] ?? createEmptyChapterProgress()
        const nextCh = updater(prevCh)

        const unlockedSet = new Set(prevCase.unlockedFindingIds)
        if (extra?.unlockFindingIds) {
          for (const fid of extra.unlockFindingIds) unlockedSet.add(fid)
        }

        const completedSet = new Set(prevCase.completedChapterIds)
        if (extra?.markChapterCompleted) {
          completedSet.add(chapterId)
        }

        const rememberedDetails = extra?.rememberedDetail
          ? {
              ...prevCase.rememberedDetails,
              [extra.rememberedDetail.key]: extra.rememberedDetail.value,
            }
          : prevCase.rememberedDetails

        const activeSession =
          extra?.updateActiveSessionStep !== undefined
            ? {
                caseId,
                chapterId,
                stepIndex: extra.updateActiveSessionStep,
                updatedAt: new Date().toISOString(),
              }
            : prev.activeSession

        return {
          ...prev,
          activeSession,
          cases: {
            ...prev.cases,
            [caseId]: {
              ...prevCase,
              unlockedFindingIds: Array.from(unlockedSet),
              completedChapterIds: Array.from(completedSet),
              rememberedDetails,
              chapters: {
                ...prevCase.chapters,
                [chapterId]: nextCh,
              },
            },
          },
        }
      })
    },
    []
  )

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }))
  }, [])

  const setChapterStep = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      stepIndex: number,
      unlockFindingIds?: string[]
    ) => {
      updateChapter(
        caseId,
        chapterId,
        (ch) => ({
          ...ch,
          currentStepIndex: stepIndex,
          maxStepReached: Math.max(ch.maxStepReached, stepIndex),
        }),
        {
          unlockFindingIds,
          updateActiveSessionStep: stepIndex,
        }
      )
    },
    [updateChapter]
  )

  const unlockFindings = useCallback((caseId: CaseId, findingIds: string[]) => {
    if (findingIds.length === 0) return
    setState((prev) => {
      const prevCase = prev.cases[caseId]
      const set = new Set(prevCase.unlockedFindingIds)
      let changed = false
      for (const f of findingIds) {
        if (!set.has(f)) {
          set.add(f)
          changed = true
        }
      }
      if (!changed) return prev
      return {
        ...prev,
        cases: {
          ...prev.cases,
          [caseId]: {
            ...prevCase,
            unlockedFindingIds: Array.from(set),
          },
        },
      }
    })
  }, [])

  const recordDialogueChoice = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      stepId: string,
      choiceId: string,
      memory?: { key: string; value: string }
    ) => {
      updateChapter(
        caseId,
        chapterId,
        (ch) => {
          const prevExplored = ch.exploredDialogueChoices[stepId] ?? []
          const nextExplored = prevExplored.includes(choiceId)
            ? prevExplored
            : [...prevExplored, choiceId]
          return {
            ...ch,
            selectedDialogueChoices: {
              ...ch.selectedDialogueChoices,
              [stepId]: choiceId,
            },
            exploredDialogueChoices: {
              ...ch.exploredDialogueChoices,
              [stepId]: nextExplored,
            },
          }
        },
        { rememberedDetail: memory }
      )
    },
    [updateChapter]
  )

  const clearDialogueSelection = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string) => {
      updateChapter(caseId, chapterId, (ch) => {
        const nextSelected = { ...ch.selectedDialogueChoices }
        delete nextSelected[stepId]
        return {
          ...ch,
          selectedDialogueChoices: nextSelected,
        }
      })
    },
    [updateChapter]
  )

  const setEvidenceSortingAnswer = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      stepId: string,
      itemId: string,
      bucketId: string
    ) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        evidenceSortingAnswers: {
          ...ch.evidenceSortingAnswers,
          [stepId]: {
            ...(ch.evidenceSortingAnswers[stepId] ?? {}),
            [itemId]: bucketId,
          },
        },
        evidenceSortingVerified: {
          ...ch.evidenceSortingVerified,
          [stepId]: false,
        },
      }))
    },
    [updateChapter]
  )

  const setEvidenceSortingVerified = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string, verified: boolean) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        evidenceSortingVerified: {
          ...ch.evidenceSortingVerified,
          [stepId]: verified,
        },
      }))
    },
    [updateChapter]
  )

  const resetEvidenceSorting = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        evidenceSortingAnswers: {
          ...ch.evidenceSortingAnswers,
          [stepId]: {},
        },
        evidenceSortingVerified: {
          ...ch.evidenceSortingVerified,
          [stepId]: false,
        },
      }))
    },
    [updateChapter]
  )

  const recordMicroscopeAnnotation = useCallback(
    (slideId: MicroscopeSlideId, annotationId: string) => {
      setState((prev) => {
        const existing = prev.lab.inspectedAnnotationsBySlide[slideId] ?? []
        if (existing.includes(annotationId)) return prev
        return {
          ...prev,
          lab: {
            ...prev.lab,
            inspectedAnnotationsBySlide: {
              ...prev.lab.inspectedAnnotationsBySlide,
              [slideId]: [...existing, annotationId],
            },
          },
        }
      })
    },
    []
  )

  const setMicroscopeMissionAnswer = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string, optionId: string) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        microscopeMissionAnswers: {
          ...ch.microscopeMissionAnswers,
          [stepId]: optionId,
        },
      }))
    },
    [updateChapter]
  )

  const setCommitteeStatementDraft = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      stepId: string,
      statementId: string,
      status: CommitteeClassification,
      findingId: string,
      verified: boolean
    ) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        committeeAnswers: {
          ...ch.committeeAnswers,
          [stepId]: {
            ...(ch.committeeAnswers[stepId] ?? {}),
            [statementId]: { status, findingId, verified },
          },
        },
      }))
    },
    [updateChapter]
  )

  const resetCommitteeStep = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        committeeAnswers: {
          ...ch.committeeAnswers,
          [stepId]: {},
        },
      }))
    },
    [updateChapter]
  )

  const setTimelineAnswer = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      stepId: string,
      milestoneId: string,
      optionId: string
    ) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        timelineAnswers: {
          ...ch.timelineAnswers,
          [stepId]: {
            ...(ch.timelineAnswers[stepId] ?? {}),
            [milestoneId]: optionId,
          },
        },
      }))
    },
    [updateChapter]
  )

  const resetTimelineStep = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        timelineAnswers: {
          ...ch.timelineAnswers,
          [stepId]: {},
        },
      }))
    },
    [updateChapter]
  )

  const setCareGoalAnswer = useCallback(
    (
      caseId: CaseId,
      chapterId: string,
      stepId: string,
      priorityId: string,
      optionId: string
    ) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        careGoalsAnswers: {
          ...ch.careGoalsAnswers,
          [stepId]: {
            ...(ch.careGoalsAnswers[stepId] ?? {}),
            [priorityId]: optionId,
          },
        },
      }))
    },
    [updateChapter]
  )

  const resetCareGoalsStep = useCallback(
    (caseId: CaseId, chapterId: string, stepId: string) => {
      updateChapter(caseId, chapterId, (ch) => ({
        ...ch,
        careGoalsAnswers: {
          ...ch.careGoalsAnswers,
          [stepId]: {},
        },
      }))
    },
    [updateChapter]
  )

  const completeChapter = useCallback(
    (caseId: CaseId, chapterId: string) => {
      updateChapter(
        caseId,
        chapterId,
        (ch) => ({ ...ch, completed: true }),
        { markChapterCompleted: true }
      )
    },
    [updateChapter]
  )

  const restartChapter = useCallback(
    (caseId: CaseId, chapterId: string) => {
      updateChapter(
        caseId,
        chapterId,
        (ch) => ({
          ...createEmptyChapterProgress(),
          exploredDialogueChoices: ch.exploredDialogueChoices,
          completed: ch.completed,
        }),
        { updateActiveSessionStep: 0 }
      )
    },
    [updateChapter]
  )

  const markLessonReviewed = useCallback((lessonId: string) => {
    setState((prev) => {
      if (prev.reviewedLessonIds.includes(lessonId)) return prev
      return {
        ...prev,
        reviewedLessonIds: [...prev.reviewedLessonIds, lessonId],
      }
    })
  }, [])

  const toggleLessonDeepened = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.deepenedLessonIds.includes(lessonId)
      return {
        ...prev,
        deepenedLessonIds: exists
          ? prev.deepenedLessonIds.filter((id) => id !== lessonId)
          : [...prev.deepenedLessonIds, lessonId],
      }
    })
  }, [])

  const answerLessonQuiz = useCallback(
    (lessonId: string, optionId: string, isCorrect: boolean) => {
      setState((prev) => {
        const reviewed = prev.reviewedLessonIds.includes(lessonId)
          ? prev.reviewedLessonIds
          : [...prev.reviewedLessonIds, lessonId]
        return {
          ...prev,
          reviewedLessonIds: reviewed,
          lessonQuizAnswers: {
            ...prev.lessonQuizAnswers,
            [lessonId]: {
              selectedOptionId: optionId,
              isCorrect,
              answeredAt: new Date().toISOString(),
            },
          },
        }
      })
    },
    []
  )

  const mark3DLayerExplored = useCallback((layerId: SpatialLayerId) => {
    setState((prev) => {
      if (prev.lab.explored3DLayers.includes(layerId)) return prev
      return {
        ...prev,
        lab: {
          ...prev.lab,
          explored3DLayers: [...prev.lab.explored3DLayers, layerId],
        },
      }
    })
  }, [])

  const markVocationExplored = useCallback((specialtyId: string) => {
    setState((prev) => {
      if (prev.exploredVocationSpecialties.includes(specialtyId)) return prev
      return {
        ...prev,
        exploredVocationSpecialties: [
          ...prev.exploredVocationSpecialties,
          specialtyId,
        ],
      }
    })
  }, [])

  const saveNotebookEntry = useCallback(
    (input: {
      id?: string
      title: string
      promptOrigin?: string
      content: string
    }): NotebookEntry => {
      const now = new Date().toISOString()
      const cleanTitle = input.title.trim() || 'Reflexión personal'
      const cleanContent = input.content.trim()
      const entryId =
        input.id ?? `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

      let savedEntry: NotebookEntry = {
        id: entryId,
        title: cleanTitle,
        promptOrigin: input.promptOrigin,
        content: cleanContent,
        createdAt: now,
        updatedAt: now,
      }

      setState((prev) => {
        const existingIndex = prev.notebook.findIndex((n) => n.id === input.id)
        if (existingIndex >= 0) {
          const prevEntry = prev.notebook[existingIndex]
          savedEntry = {
            ...prevEntry,
            title: cleanTitle,
            promptOrigin: input.promptOrigin ?? prevEntry.promptOrigin,
            content: cleanContent,
            updatedAt: now,
          }
          const copy = [...prev.notebook]
          copy[existingIndex] = savedEntry
          return { ...prev, notebook: copy }
        }
        return {
          ...prev,
          notebook: [savedEntry, ...prev.notebook],
        }
      })

      return savedEntry
    },
    []
  )

  const deleteNotebookEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notebook: prev.notebook.filter((n) => n.id !== id),
    }))
  }, [])

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultAppState(),
      preferences: prev.preferences,
    }))
  }, [])

  const dismissStorageNotice = useCallback(() => {
    setStorageNoticeDismissed(true)
  }, [])

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      storageHealth,
      storageNoticeDismissed,
      dismissStorageNotice,
      updatePreferences,
      getChapterProgress,
      setChapterStep,
      unlockFindings,
      recordDialogueChoice,
      clearDialogueSelection,
      setEvidenceSortingAnswer,
      setEvidenceSortingVerified,
      resetEvidenceSorting,
      recordMicroscopeAnnotation,
      setMicroscopeMissionAnswer,
      setCommitteeStatementDraft,
      resetCommitteeStep,
      setTimelineAnswer,
      resetTimelineStep,
      setCareGoalAnswer,
      resetCareGoalsStep,
      completeChapter,
      restartChapter,
      markLessonReviewed,
      toggleLessonDeepened,
      answerLessonQuiz,
      mark3DLayerExplored,
      markVocationExplored,
      saveNotebookEntry,
      deleteNotebookEntry,
      resetAllProgress,
    }),
    [
      state,
      storageHealth,
      storageNoticeDismissed,
      dismissStorageNotice,
      updatePreferences,
      getChapterProgress,
      setChapterStep,
      unlockFindings,
      recordDialogueChoice,
      clearDialogueSelection,
      setEvidenceSortingAnswer,
      setEvidenceSortingVerified,
      resetEvidenceSorting,
      recordMicroscopeAnnotation,
      setMicroscopeMissionAnswer,
      setCommitteeStatementDraft,
      resetCommitteeStep,
      setTimelineAnswer,
      resetTimelineStep,
      setCareGoalAnswer,
      resetCareGoalsStep,
      completeChapter,
      restartChapter,
      markLessonReviewed,
      toggleLessonDeepened,
      answerLessonQuiz,
      mark3DLayerExplored,
      markVocationExplored,
      saveNotebookEntry,
      deleteNotebookEntry,
      resetAllProgress,
    ]
  )

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  )
}
