import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Play,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ClinicalDossierPanel } from '../components/dossier/ClinicalDossierPanel'
import { ChapterStepPlayer } from '../components/stories/ChapterStepPlayer'
import { useAppState } from '../context/useAppState'
import { ALL_CASES, CASES_BY_ID } from '../data/casesIndex'
import { ILLUSTRATIONS } from '../data/illustrations'
import type { AppRoute } from '../lib/router'
import type { CaseId, MicroscopeSlideId } from '../types/content'

interface HistoriasPageProps {
  caseId?: CaseId
  chapterId?: string
  onNavigate: (route: AppRoute) => void
}

export function HistoriasPage({
  caseId,
  chapterId,
  onNavigate,
}: HistoriasPageProps) {
  const {
    state,
    getChapterProgress,
    setChapterStep,
    unlockFindings,
    completeChapter,
  } = useAppState()

  const [mobileDossierOpen, setMobileDossierOpen] = useState(false)
  const [manualFocusedFindingId, setManualFocusedFindingId] = useState<
    string | undefined
  >(undefined)
  const dossierTriggerRef = useRef<HTMLButtonElement | null>(null)
  const dossierCloseRef = useRef<HTMLButtonElement | null>(null)

  const closeMobileDossier = useCallback(() => {
    setMobileDossierOpen(false)
    window.requestAnimationFrame(() => dossierTriggerRef.current?.focus())
  }, [])

  const selectedCase = caseId ? CASES_BY_ID[caseId] : undefined
  const selectedChapter =
    selectedCase && chapterId
      ? selectedCase.chapters.find((ch) => ch.id === chapterId)
      : undefined

  const chProgress =
    selectedCase && selectedChapter
      ? getChapterProgress(selectedCase.id, selectedChapter.id)
      : null

  const currentStepIndex =
    selectedChapter && chProgress
      ? Math.min(chProgress.currentStepIndex, selectedChapter.steps.length - 1)
      : 0

  const currentStep = selectedChapter?.steps[currentStepIndex]

  const focusedFindingId =
    manualFocusedFindingId ??
    (currentStep?.type === 'narrative'
      ? currentStep.highlightFindingId
      : undefined)

  // Al entrar o cambiar de paso en un capítulo, desbloquear hallazgos correspondientes y registrar sesión activa
  useEffect(() => {
    if (!selectedCase || !selectedChapter || !currentStep) return
    const toUnlock = [
      ...selectedChapter.initialFindingIds,
      ...('unlockFindingIds' in currentStep && currentStep.unlockFindingIds
        ? currentStep.unlockFindingIds
        : []),
    ]
    unlockFindings(selectedCase.id, toUnlock)
    setChapterStep(
      selectedCase.id,
      selectedChapter.id,
      currentStepIndex,
      toUnlock
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCase?.id, selectedChapter?.id, currentStepIndex])

  // Cerrar hoja secundaria de expediente con tecla Escape y restaurar foco
  useEffect(() => {
    if (!mobileDossierOpen) return
    dossierCloseRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileDossier()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileDossierOpen, closeMobileDossier])

  const openMicroscopeSlide = (slideId: MicroscopeSlideId) => {
    setMobileDossierOpen(false)
    onNavigate({
      section: 'laboratorio',
      tool: 'microscopio',
      slideId,
    })
  }

  const openLesson = (lessonId: string) => {
    setMobileDossierOpen(false)
    onNavigate({
      section: 'aprende',
      lessonId,
    })
  }

  // VISTA 1: Índice general de Historias (/historias)
  if (!selectedCase) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        <div>
          <span className="eyebrow">Sección Historias · Guardado automático</span>
          <h1 style={{ fontSize: '2.05rem', marginTop: '0.2rem', marginBottom: '0.45rem' }}>
            Casos clínicos con voz humana
          </h1>
          <p style={{ color: 'var(--ink-secondary)', maxWidth: '68ch' }}>
            Cada historia comienza con lo que le preocupa a la persona fuera del hospital. Puedes entrar a cualquier encuentro, consultar el expediente por etapas y retomar exactamente donde lo dejaste.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {ALL_CASES.map((c) => {
            const caseProg = state.cases[c.id]
            return (
              <article
                key={c.id}
                className="editorial-surface"
                style={{ overflow: 'hidden' }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  }}
                >
                  <div style={{ background: 'var(--bg-elevated)' }}>
                    <img
                      src={ILLUSTRATIONS[c.illustrationKey]}
                      alt={c.illustrationAlt}
                      style={{
                        width: '100%',
                        height: '100%',
                        maxHeight: '290px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>
                  <div style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span className="eyebrow">
                        {c.patientName} · {c.age} años
                      </span>
                      <span className="badge">
                        <Clock size={13} />~{c.estimatedTotalMinutes} min en total
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.5rem' }}>«{c.tagline}»</h2>
                    <p style={{ fontSize: '0.93rem', color: 'var(--ink-secondary)' }}>
                      {c.everydayContext}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                        gap: '0.55rem',
                        marginTop: '0.35rem',
                      }}
                    >
                      {c.chapters.map((ch) => {
                        const done = caseProg.completedChapterIds.includes(ch.id)
                        const chState = caseProg.chapters[ch.id]
                        const inProgress =
                          !done && chState && chState.currentStepIndex > 0
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() =>
                              onNavigate({
                                section: 'historias',
                                caseId: c.id,
                                chapterId: ch.id,
                              })
                            }
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                              gap: '0.22rem',
                              padding: '0.7rem 0.85rem',
                              borderRadius: '11px',
                              border: '1px solid var(--border-strong)',
                              background: done
                                ? 'var(--status-confirmed-bg)'
                                : inProgress
                                  ? 'var(--accent-garnet-soft)'
                                  : 'var(--bg-canvas)',
                              textAlign: 'left',
                              cursor: 'pointer',
                            }}
                          >
                            <div
                              style={{
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                fontSize: '0.86rem',
                                fontWeight: 700,
                              }}
                            >
                              <span>{ch.title}</span>
                              {done ? (
                                <CheckCircle2
                                  size={15}
                                  style={{ color: 'var(--status-confirmed-fg)' }}
                                />
                              ) : (
                                <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                                  ~{ch.estimatedMinutes} min
                                </span>
                              )}
                            </div>
                            <span style={{ fontSize: '0.77rem', color: 'var(--ink-secondary)' }}>
                              {ch.explorationFocus}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    )
  }

  // VISTA 2: Portada de un caso específico y sus capítulos (/historias/:caseId)
  if (!selectedChapter || !currentStep) {
    const caseProg = state.cases[selectedCase.id]
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ paddingLeft: '0.5rem', marginBottom: '0.5rem' }}
            onClick={() => onNavigate({ section: 'historias' })}
          >
            <ArrowLeft size={16} />
            Todos los casos
          </button>

          <div className="hero-editorial">
            <div>
              <span className="eyebrow">
                {selectedCase.patientName} · {selectedCase.age} años
              </span>
              <h1 style={{ fontSize: '2rem', margin: '0.3rem 0 0.65rem' }}>
                «{selectedCase.tagline}»
              </h1>
              <p style={{ color: 'var(--ink-secondary)', marginBottom: '0.8rem' }}>
                {selectedCase.everydayContext}
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                <strong>Qué aprenderás:</strong> {selectedCase.clinicalTheme}
              </p>
            </div>
            <figure className="hero-figure">
              <img
                src={ILLUSTRATIONS[selectedCase.illustrationKey]}
                alt={selectedCase.illustrationAlt}
              />
            </figure>
          </div>
        </div>

        <div className="encounter-workspace with-dossier">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h2 style={{ fontSize: '1.35rem' }}>Encuentros del caso</h2>
            {selectedCase.chapters.map((ch) => {
              const isDone = caseProg.completedChapterIds.includes(ch.id)
              const chSt = caseProg.chapters[ch.id]
              return (
                <article
                  key={ch.id}
                  className="editorial-surface"
                  style={{
                    padding: '1.2rem 1.3rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div style={{ maxWidth: '52ch' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <span className="badge">
                        <Clock size={12} />~{ch.estimatedMinutes} min
                      </span>
                      {isDone && (
                        <span className="badge badge-confirmed">Completado</span>
                      )}
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>
                      {ch.title} · {ch.subtitle}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                      Se explora: {ch.explorationFocus}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() =>
                      onNavigate({
                        section: 'historias',
                        caseId: selectedCase.id,
                        chapterId: ch.id,
                      })
                    }
                  >
                    <Play size={16} />
                    {chSt && chSt.currentStepIndex > 0 && !isDone
                      ? `Retomar (paso ${chSt.currentStepIndex + 1})`
                      : isDone
                        ? 'Repasar encuentro'
                        : 'Iniciar encuentro'}
                  </button>
                </article>
              )
            })}
          </div>

          <div>
            <ClinicalDossierPanel
              clinicalCase={selectedCase}
              unlockedFindingIds={caseProg.unlockedFindingIds}
              onOpenMicroscopeSlide={openMicroscopeSlide}
              onOpenLesson={openLesson}
            />
          </div>
        </div>
      </div>
    )
  }

  // VISTA 3: Encuentro jugable activo (/historias/:caseId/:chapterId)
  // En iPad horizontal (>=960px): 2 paneles simultáneos (conversación + expediente).
  // En iPhone / pantallas verticales: hilo narrativo principal + barra para abrir expediente en vista secundaria.
  const unlockedIds = state.cases[selectedCase.id].unlockedFindingIds
  const chIdx = selectedCase.chapters.findIndex(
    (c) => c.id === selectedChapter.id
  )

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setManualFocusedFindingId(undefined)
      setChapterStep(selectedCase.id, selectedChapter.id, currentStepIndex - 1)
      window.scrollTo({ top: 0 })
    }
  }

  const handleNextStep = () => {
    if (currentStepIndex < selectedChapter.steps.length - 1) {
      setManualFocusedFindingId(undefined)
      const nextIdx = currentStepIndex + 1
      const nextStep = selectedChapter.steps[nextIdx]
      const extraUnlock =
        'unlockFindingIds' in nextStep ? nextStep.unlockFindingIds : undefined
      setChapterStep(selectedCase.id, selectedChapter.id, nextIdx, extraUnlock)
      if (nextIdx === selectedChapter.steps.length - 1) {
        completeChapter(selectedCase.id, selectedChapter.id)
      }
      window.scrollTo({ top: 0 })
    }
  }

  const handleFinishChapterAndNext = () => {
    setManualFocusedFindingId(undefined)
    completeChapter(selectedCase.id, selectedChapter.id)
    if (chIdx < selectedCase.chapters.length - 1) {
      const nextChapter = selectedCase.chapters[chIdx + 1]
      onNavigate({
        section: 'historias',
        caseId: selectedCase.id,
        chapterId: nextChapter.id,
      })
      window.scrollTo({ top: 0 })
    } else {
      onNavigate({
        section: 'historias',
        caseId: selectedCase.id,
      })
      window.scrollTo({ top: 0 })
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Navegación superior de capítulos del caso */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.65rem',
        }}
      >
        <button
          type="button"
          className="btn btn-ghost"
          style={{ paddingLeft: '0.45rem' }}
          onClick={() =>
            onNavigate({ section: 'historias', caseId: selectedCase.id })
          }
        >
          <ArrowLeft size={16} />
          {selectedCase.patientName} · Capítulos
        </button>

        <nav
          aria-label="Capítulos de este caso"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}
        >
          {selectedCase.chapters.map((ch) => {
            const active = ch.id === selectedChapter.id
            const done =
              state.cases[selectedCase.id].completedChapterIds.includes(ch.id)
            return (
              <button
                key={ch.id}
                type="button"
                className={active ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{
                  minHeight: '44px',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.8rem',
                }}
                aria-current={active ? 'step' : undefined}
                onClick={() =>
                  onNavigate({
                    section: 'historias',
                    caseId: selectedCase.id,
                    chapterId: ch.id,
                  })
                }
              >
                {ch.title}
                {done && !active && (
                  <CheckCircle2 size={13} aria-label="Completado" />
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Barra para abrir expediente como vista secundaria en iPhone / iPad vertical */}
      <div className="mobile-dossier-bar">
        <div>
          <strong style={{ fontSize: '0.88rem', display: 'block' }}>
            Expediente de {selectedCase.patientName.split(' ')[0]}
          </strong>
          <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            {unlockedIds.length} documentos desbloqueados con glosario
          </span>
        </div>
        <button
          ref={dossierTriggerRef}
          type="button"
          className="btn btn-garnet-outline"
          style={{ minHeight: '44px', padding: '0.45rem 0.85rem', fontSize: '0.84rem' }}
          onClick={() => setMobileDossierOpen(true)}
        >
          <FileText size={16} />
          Abrir expediente
        </button>
      </div>

      {/* Área de trabajo: 2 paneles en iPad horizontal, 1 panel en iPhone */}
      <div className="encounter-workspace with-dossier">
        <div>
          <ChapterStepPlayer
            clinicalCase={selectedCase}
            chapter={selectedChapter}
            step={currentStep}
            stepIndex={currentStepIndex}
            totalSteps={selectedChapter.steps.length}
            onPrevStep={handlePrevStep}
            onNextStep={handleNextStep}
            onFinishChapterAndNext={handleFinishChapterAndNext}
            onOpenMobileDossier={(fid) => {
              if (fid) setManualFocusedFindingId(fid)
              if (window.innerWidth < 960) {
                setMobileDossierOpen(true)
              }
            }}
            onOpenLesson={openLesson}
          />
        </div>

        <div className="dossier-desktop-panel">
          <ClinicalDossierPanel
            clinicalCase={selectedCase}
            unlockedFindingIds={unlockedIds}
            highlightedFindingId={focusedFindingId}
            onOpenMicroscopeSlide={openMicroscopeSlide}
            onOpenLesson={openLesson}
          />
        </div>
      </div>

      {/* Hoja secundaria modal para el expediente en iPhone / vertical */}
      {mobileDossierOpen && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Expediente clínico de ${selectedCase.patientName}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMobileDossier()
          }}
        >
          <div className="sheet-panel">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.85rem',
              }}
            >
              <strong style={{ fontSize: '1.05rem' }}>
                Vista de expediente clínico
              </strong>
              <button
                ref={dossierCloseRef}
                type="button"
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.75rem' }}
                onClick={closeMobileDossier}
              >
                <X size={16} />
                Volver al hilo
              </button>
            </div>

            <ClinicalDossierPanel
              clinicalCase={selectedCase}
              unlockedFindingIds={unlockedIds}
              highlightedFindingId={focusedFindingId}
              onOpenMicroscopeSlide={openMicroscopeSlide}
              onOpenLesson={openLesson}
            />
          </div>
        </div>
      )}
    </div>
  )
}
