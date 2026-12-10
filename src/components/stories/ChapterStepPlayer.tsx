import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { useAppState } from '../../context/useAppState'
import { MICROSCOPE_SLIDES } from '../../data/labData'
import { LESSONS_BY_ID } from '../../data/lessonsData'
import type {
  CaseChapter,
  ChapterStep,
  ClinicalCase,
  CommitteeClassification,
} from '../../types/content'
import { VirtualMicroscope } from '../lab/VirtualMicroscope'
import { PersonalNotebook } from '../notebook/PersonalNotebook'

interface ChapterStepPlayerProps {
  clinicalCase: ClinicalCase
  chapter: CaseChapter
  step: ChapterStep
  stepIndex: number
  totalSteps: number
  onPrevStep: () => void
  onNextStep: () => void
  onFinishChapterAndNext: () => void
  onOpenMobileDossier: (findingId?: string) => void
  onOpenLesson: (lessonId: string) => void
}

const IMPACT_META = {
  'abre-conversacion': {
    badge: 'Abre la conversación',
    className: 'badge badge-confirmed',
  },
  'parcial-tecnico': {
    badge: 'Preciso pero distante',
    className: 'badge badge-pending',
  },
  'cierra-conversacion': {
    badge: 'Cierra la conversación',
    className: 'badge badge-human',
  },
} as const

export function ChapterStepPlayer({
  clinicalCase,
  chapter,
  step,
  stepIndex,
  totalSteps,
  onPrevStep,
  onNextStep,
  onFinishChapterAndNext,
  onOpenMobileDossier,
  onOpenLesson,
}: ChapterStepPlayerProps) {
  const {
    state,
    getChapterProgress,
    recordDialogueChoice,
    clearDialogueSelection,
    setEvidenceSortingAnswer,
    setEvidenceSortingVerified,
    resetEvidenceSorting,
    setMicroscopeMissionAnswer,
    setCommitteeStatementDraft,
    resetCommitteeStep,
    setTimelineAnswer,
    resetTimelineStep,
    setCareGoalAnswer,
    resetCareGoalsStep,
    restartChapter,
  } = useAppState()

  const chapterProgress = getChapterProgress(clinicalCase.id, chapter.id)
  const caseProgress = state.cases[clinicalCase.id]
  const [showNotebookInClosing, setShowNotebookInClosing] = useState(false)

  const chapterIndex = clinicalCase.chapters.findIndex(
    (c) => c.id === chapter.id
  )
  const hasNextChapter = chapterIndex < clinicalCase.chapters.length - 1

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Barra de progreso del encuentro */}
      <div
        className="editorial-surface"
        style={{
          padding: '0.85rem 1.15rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <div>
          <span className="eyebrow">
            {clinicalCase.patientName} · {chapter.title}
          </span>
          <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Momento {stepIndex + 1} de {totalSteps} · Guardado automático activo
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              style={{
                width: idx === stepIndex ? '24px' : '10px',
                height: '8px',
                borderRadius: '999px',
                background:
                  idx === stepIndex
                    ? 'var(--accent-garnet)'
                    : idx < stepIndex
                      ? 'var(--status-confirmed-fg)'
                      : 'var(--border-strong)',
                transition: 'width var(--transition-fast)',
              }}
            />
          ))}
        </div>
      </div>

      {/* 1. PASO NARRATIVO / ESCENA HUMANA */}
      {step.type === 'narrative' && (
        <section
          className="editorial-surface"
          style={{ padding: '1.45rem' }}
          aria-labelledby={`heading-${step.id}`}
        >
          <span className="eyebrow">{step.sceneContext}</span>
          <h2
            id={`heading-${step.id}`}
            style={{ fontSize: '1.55rem', marginTop: '0.3rem', marginBottom: '1.15rem' }}
          >
            {step.heading}
          </h2>

          <div className="dialogue-stream">
            {step.exchanges.map((ex, i) => (
              <div key={i} className={`exchange-card kind-${ex.kind}`}>
                <div className="speaker-line">
                  <span className="speaker-name">{ex.speaker}</span>
                  <span className="speaker-role">· {ex.role}</span>
                </div>
                <p className="exchange-text">{ex.text}</p>
              </div>
            ))}
          </div>

          {step.observerPrompt && (
            <div
              style={{
                marginTop: '1.15rem',
                padding: '0.9rem 1.05rem',
                borderRadius: '12px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                fontSize: '0.9rem',
                color: 'var(--ink-secondary)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <span>{step.observerPrompt}</span>
              {step.highlightFindingId && (
                <button
                  type="button"
                  className="btn btn-garnet-outline"
                  onClick={() => onOpenMobileDossier(step.highlightFindingId)}
                >
                  <FileSearch size={16} />
                  Revisar documento en expediente
                </button>
              )}
            </div>
          )}

          <div
            style={{
              marginTop: '1.4rem',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onPrevStep}
              disabled={stepIndex === 0}
            >
              <ArrowLeft size={17} />
              Anterior
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onNextStep}
            >
              Continuar escena
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      )}

      {/* 2. PASO DE DIÁLOGO RAMIFICADO */}
      {step.type === 'dialogue' && (() => {
        const selectedChoiceId = chapterProgress.selectedDialogueChoices[step.id]
        const exploredIds = chapterProgress.exploredDialogueChoices[step.id] ?? []
        const selectedChoice = step.choices.find((c) => c.id === selectedChoiceId)

        const memoryValue = step.callbackMemoryKey
          ? caseProgress.rememberedDetails[step.callbackMemoryKey]
          : undefined
        const callbackText =
          step.callbackVariants &&
          (memoryValue && step.callbackVariants[memoryValue]
            ? step.callbackVariants[memoryValue]
            : Object.values(step.callbackVariants)[0])

        return (
          <section
            className="editorial-surface"
            style={{ padding: '1.45rem' }}
            aria-labelledby={`dlg-title-${step.id}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <MessageSquare size={16} style={{ color: 'var(--status-human-fg)' }} />
              <span className="eyebrow">Decisión de comunicación clínica</span>
            </div>
            <h2
              id={`dlg-title-${step.id}`}
              style={{ fontSize: '1.45rem', marginTop: '0.3rem', marginBottom: '0.5rem' }}
            >
              {step.situationTitle}
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--ink-secondary)',
                marginBottom: '1rem',
              }}
            >
              {step.contextHint}
            </p>

            {callbackText && (
              <div
                style={{
                  marginBottom: '1rem',
                  padding: '0.75rem 0.95rem',
                  borderRadius: '11px',
                  background: 'var(--accent-garnet-soft)',
                  border: '1px solid var(--accent-garnet-border)',
                  fontSize: '0.87rem',
                  color: 'var(--ink-primary)',
                }}
              >
                <strong>Hilo de la primera visita:</strong> {callbackText}
              </div>
            )}

            <div className="exchange-card kind-patient" style={{ marginBottom: '1.15rem' }}>
              <div className="speaker-line">
                <span className="speaker-name">{step.patientPrompt.speaker}</span>
                <span className="speaker-role">· {step.patientPrompt.role}</span>
              </div>
              <p className="exchange-text">{step.patientPrompt.text}</p>
            </div>

            {!selectedChoice ? (
              <div
                role="group"
                aria-label="Opciones de respuesta en consulta"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                {step.choices.map((choice, idx) => {
                  const alreadyExplored = exploredIds.includes(choice.id)
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      data-testid={`dialogue-choice-${choice.id}`}
                      onClick={() =>
                        recordDialogueChoice(
                          clinicalCase.id,
                          chapter.id,
                          step.id,
                          choice.id,
                          choice.setsMemory
                            ? {
                                key: choice.setsMemory.key,
                                value: choice.setsMemory.value,
                              }
                            : undefined
                        )
                      }
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '0.38rem',
                        padding: '1rem 1.15rem',
                        borderRadius: '13px',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-canvas)',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition:
                          'border-color var(--transition-fast), background-color var(--transition-fast)',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.5rem',
                        }}
                      >
                        <span className="eyebrow">Enfoque {idx + 1}</span>
                        {alreadyExplored && (
                          <span className="badge" style={{ fontSize: '0.72rem' }}>
                            Ya explorado
                          </span>
                        )}
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.06rem',
                          lineHeight: 1.52,
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {choice.responseText}
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                aria-live="polite"
              >
                <div className="exchange-card kind-clinician">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.4rem',
                    }}
                  >
                    <span className="speaker-name">Respuesta elegida</span>
                    <span className={IMPACT_META[selectedChoice.impact].className}>
                      {IMPACT_META[selectedChoice.impact].badge}
                    </span>
                  </div>
                  <p className="exchange-text">{selectedChoice.responseText}</p>
                </div>

                <div className="exchange-card kind-patient">
                  <div className="speaker-line">
                    <span className="speaker-name">
                      Reacción de {step.patientPrompt.speaker}
                    </span>
                  </div>
                  <p className="exchange-text">{selectedChoice.patientReply}</p>
                </div>

                <div
                  style={{
                    padding: '1.05rem 1.2rem',
                    borderRadius: '13px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <span className="eyebrow" style={{ display: 'block', marginBottom: '0.25rem' }}>
                    Análisis del equipo docente · {selectedChoice.approachTag}
                  </span>
                  <p style={{ fontSize: '0.94rem', marginBottom: '0.5rem' }}>
                    {selectedChoice.mentorFeedback}
                  </p>
                  <p style={{ fontSize: '0.87rem', color: 'var(--ink-secondary)' }}>
                    <strong>Principio clínico:</strong> {selectedChoice.clinicalPrinciple}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      clearDialogueSelection(
                        clinicalCase.id,
                        chapter.id,
                        step.id
                      )
                    }
                  >
                    <RotateCcw size={16} />
                    Volver y probar otro enfoque ({exploredIds.length}/{step.choices.length} explorados)
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onNextStep}
                  >
                    Continuar con este aprendizaje
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            )}

            {!selectedChoice && (
              <div style={{ marginTop: '1.2rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onPrevStep}
                  disabled={stepIndex === 0}
                >
                  <ArrowLeft size={17} />
                  Anterior
                </button>
              </div>
            )}
          </section>
        )
      })()}

      {/* 3. PASO DE CLASIFICACIÓN DE EVIDENCIA EN CONSULTA (Elena Cap. 1) */}
      {step.type === 'evidence-sorting' && (() => {
        const answers = chapterProgress.evidenceSortingAnswers[step.id] ?? {}
        const verified = Boolean(chapterProgress.evidenceSortingVerified[step.id])
        const allAnswered = step.items.every((it) => Boolean(answers[it.id]))
        const allCorrect =
          verified &&
          step.items.every((it) => answers[it.id] === it.correctBucketId)

        return (
          <section
            className="editorial-surface"
            style={{ padding: '1.45rem' }}
            aria-labelledby={`sort-title-${step.id}`}
          >
            <span className="eyebrow">Lectura crítica del expediente</span>
            <h2
              id={`sort-title-${step.id}`}
              style={{ fontSize: '1.45rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}
            >
              {step.title}
            </h2>
            <p
              style={{
                fontSize: '0.93rem',
                color: 'var(--ink-secondary)',
                marginBottom: '1rem',
              }}
            >
              {step.instructions}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {step.items.map((item, idx) => {
                const chosenBucket = answers[item.id]
                const isCorrect = chosenBucket === item.correctBucketId
                return (
                  <div
                    key={item.id}
                    style={{
                      padding: '1rem 1.1rem',
                      borderRadius: '12px',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <p style={{ fontWeight: 600, marginBottom: '0.65rem' }}>
                      {idx + 1}. {item.statement}
                    </p>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                        gap: '0.5rem',
                      }}
                    >
                      {step.buckets.map((b) => {
                        const active = chosenBucket === b.id
                        return (
                          <button
                            key={b.id}
                            type="button"
                            className={
                              active ? 'btn btn-primary' : 'btn btn-secondary'
                            }
                            style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                            aria-pressed={active}
                            onClick={() =>
                              setEvidenceSortingAnswer(
                                clinicalCase.id,
                                chapter.id,
                                step.id,
                                item.id,
                                b.id
                              )
                            }
                          >
                            {b.label}
                          </button>
                        )
                      })}
                    </div>

                    {verified && chosenBucket && (
                      <div
                        style={{
                          marginTop: '0.65rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: '9px',
                          fontSize: '0.86rem',
                          background: isCorrect
                            ? 'var(--status-confirmed-bg)'
                            : 'var(--status-pending-bg)',
                          color: isCorrect
                            ? 'var(--status-confirmed-fg)'
                            : 'var(--status-pending-fg)',
                          border: `1px solid ${
                            isCorrect
                              ? 'var(--status-confirmed-border)'
                              : 'var(--status-pending-border)'
                          }`,
                        }}
                      >
                        <strong>{isCorrect ? 'Bien distinguido: ' : 'Revisa este punto: '}</strong>
                        {item.explanation}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onPrevStep}
                >
                  <ArrowLeft size={17} />
                  Anterior
                </button>
                {verified && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() =>
                      resetEvidenceSorting(clinicalCase.id, chapter.id, step.id)
                    }
                  >
                    <RotateCcw size={16} />
                    Repetir clasificación
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {!verified ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!allAnswered}
                    onClick={() =>
                      setEvidenceSortingVerified(
                        clinicalCase.id,
                        chapter.id,
                        step.id,
                        true
                      )
                    }
                  >
                    Comprobar respuestas
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onNextStep}
                  >
                    {allCorrect ? 'Continuar al cierre' : 'Continuar con la retroalimentación'}
                    <ArrowRight size={17} />
                  </button>
                )}
              </div>
            </div>
          </section>
        )
      })()}

      {/* 4. PASO DE MISIÓN EN EL MICROSCOPIO (Elena Cap. 2) */}
      {step.type === 'microscope-mission' && (() => {
        const slide = MICROSCOPE_SLIDES[step.slideId]
        const inspectedCount =
          (state.lab.inspectedAnnotationsBySlide[step.slideId] ?? []).length
        const selectedOptionId =
          chapterProgress.microscopeMissionAnswers[step.id]
        const selectedOption = step.synthesisQuestion.options.find(
          (o) => o.id === selectedOptionId
        )

        return (
          <section
            className="editorial-surface"
            style={{ padding: '1.35rem' }}
            aria-labelledby={`mic-title-${step.id}`}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.5rem',
              }}
            >
              <span className="eyebrow">Actividad de Anatomía Patológica</span>
              <span
                className={
                  inspectedCount >= step.minAnnotationsToInspect
                    ? 'badge badge-confirmed'
                    : 'badge badge-pending'
                }
              >
                Estructuras exploradas: {inspectedCount}/{step.minAnnotationsToInspect} recomendadas
              </span>
            </div>

            <h2
              id={`mic-title-${step.id}`}
              style={{ fontSize: '1.42rem', marginBottom: '0.45rem' }}
            >
              {step.title}
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--ink-secondary)',
                marginBottom: '1.1rem',
              }}
            >
              {step.instructions}
            </p>

            {slide && <VirtualMicroscope key={slide.id} slide={slide} compact />}

            {/* Pregunta de síntesis tras mirar el tejido */}
            <div
              style={{
                marginTop: '1.35rem',
                padding: '1.15rem',
                borderRadius: '14px',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <span className="eyebrow">Síntesis diagnóstica</span>
              <h3 style={{ fontSize: '1.12rem', marginTop: '0.25rem', marginBottom: '0.8rem' }}>
                {step.synthesisQuestion.prompt}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {step.synthesisQuestion.options.map((opt) => {
                  const isChosen = selectedOptionId === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setMicroscopeMissionAnswer(
                          clinicalCase.id,
                          chapter.id,
                          step.id,
                          opt.id
                        )
                      }
                      aria-pressed={isChosen}
                      style={{
                        padding: '0.85rem 1rem',
                        minHeight: '48px',
                        borderRadius: '11px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        border: isChosen
                          ? '1.5px solid var(--accent-garnet)'
                          : '1px solid var(--border-hairline)',
                        background: isChosen
                          ? 'var(--accent-garnet-soft)'
                          : 'var(--bg-surface)',
                        fontWeight: isChosen ? 600 : 400,
                      }}
                    >
                      {opt.text}
                    </button>
                  )
                })}
              </div>

              {selectedOption && (
                <div
                  role="status"
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '10px',
                    background: selectedOption.isCorrect
                      ? 'var(--status-confirmed-bg)'
                      : 'var(--status-pending-bg)',
                    color: selectedOption.isCorrect
                      ? 'var(--status-confirmed-fg)'
                      : 'var(--status-pending-fg)',
                    border: `1px solid ${
                      selectedOption.isCorrect
                        ? 'var(--status-confirmed-border)'
                        : 'var(--status-pending-border)'
                    }`,
                    fontSize: '0.9rem',
                  }}
                >
                  {selectedOption.feedback}
                </div>
              )}
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onPrevStep}
              >
                <ArrowLeft size={17} />
                Anterior
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!selectedOption}
                onClick={onNextStep}
              >
                Continuar al cierre de Patología
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )
      })()}

      {/* 5. PASO DE COMITÉ DE TUMORES INTERACTIVO (Elena Cap. 3) */}
      {step.type === 'committee' && (() => {
        const answers = chapterProgress.committeeAnswers[step.id] ?? {}
        const availableFindings = clinicalCase.findings.filter((f) =>
          step.availableFindingIds.includes(f.id)
        )
        const allVerified = step.statements.every(
          (st) => answers[st.id]?.verified
        )

        return (
          <section
            className="editorial-surface"
            style={{ padding: '1.45rem' }}
            aria-labelledby={`com-title-${step.id}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Users size={16} style={{ color: 'var(--status-human-fg)' }} />
              <span className="eyebrow">Comité multidisciplinario de tumores</span>
            </div>
            <h2
              id={`com-title-${step.id}`}
              style={{ fontSize: '1.45rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}
            >
              {step.title}
            </h2>
            <p
              style={{
                fontSize: '0.93rem',
                color: 'var(--ink-secondary)',
                marginBottom: '1rem',
              }}
            >
              {step.instructions}
            </p>

            {/* Resumen rápido de voces en la mesa */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '0.65rem',
                marginBottom: '1.25rem',
              }}
            >
              {step.specialtiesVoices.map((sv) => (
                <div
                  key={sv.specialty}
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: '11px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: '0.84rem',
                  }}
                >
                  <strong style={{ display: 'block', color: 'var(--status-human-fg)' }}>
                    {sv.specialty} · {sv.clinician}
                  </strong>
                  <span style={{ color: 'var(--ink-secondary)' }}>
                    {sv.observation}
                  </span>
                </div>
              ))}
            </div>

            {/* Tarjetas de deliberación con clasificación + hallazgo que la justifica */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {step.statements.map((st, idx) => {
                const rec = answers[st.id] ?? {
                  status: '' as CommitteeClassification,
                  findingId: '',
                  verified: false,
                }
                const statusOk = rec.status === st.correctStatus
                const findingOk = rec.findingId === st.correctFindingId
                const fullyOk = rec.verified && statusOk && findingOk

                return (
                  <article
                    key={st.id}
                    style={{
                      padding: '1.1rem 1.15rem',
                      borderRadius: '13px',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.08rem',
                        fontWeight: 500,
                        marginBottom: '0.8rem',
                      }}
                    >
                      {idx + 1}. «{st.statement}»
                    </p>

                    <div style={{ marginBottom: '0.75rem' }}>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: 'var(--ink-muted)',
                          marginBottom: '0.35rem',
                        }}
                      >
                        Paso A · ¿Cómo clasifica el comité esta afirmación?
                      </span>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                          gap: '0.45rem',
                        }}
                      >
                        {(
                          [
                            ['sabemos', 'Sabemos'],
                            ['falta-confirmar', 'Falta confirmar'],
                            ['conversar-con-elena', 'Debemos conversar con Elena'],
                          ] as [CommitteeClassification, string][]
                        ).map(([val, label]) => {
                          const active = rec.status === val
                          return (
                            <button
                              key={val}
                              type="button"
                              className={
                                active ? 'btn btn-primary' : 'btn btn-secondary'
                              }
                              style={{ fontSize: '0.84rem', padding: '0.5rem 0.75rem' }}
                              aria-pressed={active}
                              onClick={() =>
                                setCommitteeStatementDraft(
                                  clinicalCase.id,
                                  chapter.id,
                                  step.id,
                                  st.id,
                                  val,
                                  rec.findingId,
                                  false
                                )
                              }
                            >
                              {label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div style={{ marginBottom: '0.75rem' }}>
                      <label
                        htmlFor={`finding-select-${st.id}`}
                        style={{
                          display: 'block',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: 'var(--ink-muted)',
                          marginBottom: '0.35rem',
                        }}
                      >
                        Paso B · ¿Qué hallazgo del expediente justifica tu clasificación?
                      </label>
                      <select
                        id={`finding-select-${st.id}`}
                        value={rec.findingId}
                        onChange={(e) =>
                          setCommitteeStatementDraft(
                            clinicalCase.id,
                            chapter.id,
                            step.id,
                            st.id,
                            rec.status || 'sabemos',
                            e.target.value,
                            false
                          )
                        }
                        style={{
                          width: '100%',
                          minHeight: '44px',
                          padding: '0.5rem 0.75rem',
                          borderRadius: '10px',
                          border: '1px solid var(--border-strong)',
                          background: 'var(--bg-surface)',
                          fontSize: '0.88rem',
                        }}
                      >
                        <option value="">
                          Selecciona el documento pertinente del expediente…
                        </option>
                        {availableFindings.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.code} · {f.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      className="btn btn-garnet-outline"
                      disabled={!rec.status || !rec.findingId}
                      onClick={() =>
                        setCommitteeStatementDraft(
                          clinicalCase.id,
                          chapter.id,
                          step.id,
                          st.id,
                          rec.status,
                          rec.findingId,
                          true
                        )
                      }
                    >
                      Verificar relación evidencia-conclusión
                    </button>

                    {rec.verified && (
                      <div
                        role="status"
                        style={{
                          marginTop: '0.75rem',
                          padding: '0.8rem 0.95rem',
                          borderRadius: '10px',
                          fontSize: '0.88rem',
                          background: fullyOk
                            ? 'var(--status-confirmed-bg)'
                            : 'var(--status-pending-bg)',
                          color: fullyOk
                            ? 'var(--status-confirmed-fg)'
                            : 'var(--status-pending-fg)',
                          border: `1px solid ${
                            fullyOk
                              ? 'var(--status-confirmed-border)'
                              : 'var(--status-pending-border)'
                          }`,
                        }}
                      >
                        {fullyOk
                          ? st.feedbackCorrect
                          : !statusOk
                            ? st.feedbackWrongStatus[rec.status]
                            : st.feedbackWrongFinding}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <div
              style={{
                marginTop: '1.3rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onPrevStep}
                >
                  <ArrowLeft size={17} />
                  Anterior
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() =>
                    resetCommitteeStep(clinicalCase.id, chapter.id, step.id)
                  }
                >
                  <RotateCcw size={16} />
                  Reiniciar comité
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={!allVerified}
                onClick={onNextStep}
              >
                Cerrar sesión del comité
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )
      })()}

      {/* 6. PASO DE LÍNEA DE TIEMPO INTERACTIVA (Andrés) */}
      {step.type === 'timeline' && (() => {
        const answers = chapterProgress.timelineAnswers[step.id] ?? {}
        const allAnswered = step.milestones.every((m) => Boolean(answers[m.id]))

        return (
          <section
            className="editorial-surface"
            style={{ padding: '1.45rem' }}
            aria-labelledby={`tl-title-${step.id}`}
          >
            <span className="eyebrow">Mapa diagnóstico paso a paso</span>
            <h2
              id={`tl-title-${step.id}`}
              style={{ fontSize: '1.45rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}
            >
              {step.title}
            </h2>
            <p
              style={{
                fontSize: '0.93rem',
                color: 'var(--ink-secondary)',
                marginBottom: '1.15rem',
              }}
            >
              {step.instructions}
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                borderLeft: '3px solid var(--accent-garnet-border)',
                paddingLeft: '1rem',
              }}
            >
              {step.milestones.map((ms) => {
                const chosenId = answers[ms.id]
                const chosenOpt = ms.options.find((o) => o.id === chosenId)
                return (
                  <article
                    key={ms.id}
                    style={{
                      padding: '1.05rem',
                      borderRadius: '13px',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <span className="eyebrow">{ms.timeLabel}</span>
                    <h3 style={{ fontSize: '1.14rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
                      {ms.milestoneTitle}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--ink-secondary)',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {ms.clinicalContext}
                    </p>

                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      {ms.options.map((opt) => {
                        const active = chosenId === opt.id
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setTimelineAnswer(
                                clinicalCase.id,
                                chapter.id,
                                step.id,
                                ms.id,
                                opt.id
                              )
                            }
                            aria-pressed={active}
                            style={{
                              padding: '0.8rem 0.95rem',
                              borderRadius: '10px',
                              textAlign: 'left',
                              cursor: 'pointer',
                              border: active
                                ? '1.5px solid var(--accent-garnet)'
                                : '1px solid var(--border-strong)',
                              background: active
                                ? 'var(--accent-garnet-soft)'
                                : 'var(--bg-surface)',
                            }}
                          >
                            <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                              Pregunta: {opt.clinicalQuestion}
                            </div>
                            <div
                              style={{
                                fontSize: '0.83rem',
                                color: 'var(--ink-secondary)',
                                marginTop: '0.2rem',
                              }}
                            >
                              Próximo encuentro: {opt.nextCommunication}
                            </div>
                          </button>
                        )
                      })}
                    </div>

                    {chosenOpt && (
                      <div
                        role="status"
                        style={{
                          marginTop: '0.7rem',
                          padding: '0.75rem 0.9rem',
                          borderRadius: '9px',
                          fontSize: '0.86rem',
                          background: chosenOpt.isCorrect
                            ? 'var(--status-confirmed-bg)'
                            : 'var(--status-pending-bg)',
                          color: chosenOpt.isCorrect
                            ? 'var(--status-confirmed-fg)'
                            : 'var(--status-pending-fg)',
                          border: `1px solid ${
                            chosenOpt.isCorrect
                              ? 'var(--status-confirmed-border)'
                              : 'var(--status-pending-border)'
                          }`,
                        }}
                      >
                        {chosenOpt.feedback}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <div
              style={{
                marginTop: '1.3rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onPrevStep}
                >
                  <ArrowLeft size={17} />
                  Anterior
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() =>
                    resetTimelineStep(clinicalCase.id, chapter.id, step.id)
                  }
                >
                  <RotateCcw size={16} />
                  Repetir línea de tiempo
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={!allAnswered}
                onClick={onNextStep}
              >
                Continuar al cierre
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )
      })()}

      {/* 7. PASO DE OBJETIVOS DEL CUIDADO Y COORDINACIÓN PALIATIVA (Rosa) */}
      {step.type === 'care-goals' && (() => {
        const answers = chapterProgress.careGoalsAnswers[step.id] ?? {}
        const allAnswered = step.priorities.every((p) => Boolean(answers[p.id]))

        return (
          <section
            className="editorial-surface"
            style={{ padding: '1.45rem' }}
            aria-labelledby={`cg-title-${step.id}`}
          >
            <span className="eyebrow">Cuidados paliativos y trabajo en red</span>
            <h2
              id={`cg-title-${step.id}`}
              style={{ fontSize: '1.45rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}
            >
              {step.title}
            </h2>
            <p
              style={{
                fontSize: '0.93rem',
                color: 'var(--ink-secondary)',
                marginBottom: '1.15rem',
              }}
            >
              {step.instructions}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
              {step.priorities.map((prio) => {
                const chosenId = answers[prio.id]
                const chosenOpt = prio.options.find((o) => o.id === chosenId)
                return (
                  <article
                    key={prio.id}
                    style={{
                      padding: '1.1rem',
                      borderRadius: '13px',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <span className="badge badge-human" style={{ marginBottom: '0.45rem' }}>
                      {prio.speaker} · {prio.priorityLabel}
                    </span>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.08rem',
                        marginBottom: '0.8rem',
                      }}
                    >
                      {prio.quote}
                    </p>

                    <div style={{ display: 'grid', gap: '0.55rem' }}>
                      {prio.options.map((opt) => {
                        const active = chosenId === opt.id
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setCareGoalAnswer(
                                clinicalCase.id,
                                chapter.id,
                                step.id,
                                prio.id,
                                opt.id
                              )
                            }
                            aria-pressed={active}
                            style={{
                              padding: '0.8rem 0.95rem',
                              borderRadius: '10px',
                              textAlign: 'left',
                              cursor: 'pointer',
                              border: active
                                ? '1.5px solid var(--accent-garnet)'
                                : '1px solid var(--border-strong)',
                              background: active
                                ? 'var(--accent-garnet-soft)'
                                : 'var(--bg-surface)',
                            }}
                          >
                            <div
                              style={{
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                color: 'var(--status-human-fg)',
                                marginBottom: '0.2rem',
                              }}
                            >
                              {opt.teamRoles}
                            </div>
                            <div style={{ fontSize: '0.89rem' }}>
                              {opt.proposedAction}
                            </div>
                          </button>
                        )
                      })}
                    </div>

                    {chosenOpt && (
                      <div
                        role="status"
                        style={{
                          marginTop: '0.7rem',
                          padding: '0.75rem 0.9rem',
                          borderRadius: '9px',
                          fontSize: '0.86rem',
                          background: chosenOpt.isAligned
                            ? 'var(--status-confirmed-bg)'
                            : 'var(--status-pending-bg)',
                          color: chosenOpt.isAligned
                            ? 'var(--status-confirmed-fg)'
                            : 'var(--status-pending-fg)',
                          border: `1px solid ${
                            chosenOpt.isAligned
                              ? 'var(--status-confirmed-border)'
                              : 'var(--status-pending-border)'
                          }`,
                        }}
                      >
                        {chosenOpt.feedback}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <div
              style={{
                marginTop: '1.3rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onPrevStep}
                >
                  <ArrowLeft size={17} />
                  Anterior
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() =>
                    resetCareGoalsStep(clinicalCase.id, chapter.id, step.id)
                  }
                >
                  <RotateCcw size={16} />
                  Repetir mapa de prioridades
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={!allAnswered}
                onClick={onNextStep}
              >
                Continuar al cierre
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )
      })()}

      {/* 8. PASO DE CIERRE Y RESUMEN DEL ENCUENTRO */}
      {step.type === 'closing' && (
        <section
          className="editorial-surface"
          style={{ padding: '1.5rem' }}
          aria-labelledby={`close-title-${step.id}`}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--status-confirmed-fg)' }} />
            <span className="eyebrow">Síntesis de aprendizaje</span>
          </div>
          <h2
            id={`close-title-${step.id}`}
            style={{ fontSize: '1.52rem', marginTop: '0.3rem', marginBottom: '0.9rem' }}
          >
            {step.summaryTitle}
          </h2>

          <ul
            style={{
              margin: '0 0 1.1rem',
              paddingLeft: '1.2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
              fontSize: '0.96rem',
            }}
          >
            {step.whatWeLearned.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>

          <div
            style={{
              padding: '1rem 1.15rem',
              borderRadius: '12px',
              background: 'var(--accent-garnet-soft)',
              border: '1px solid var(--accent-garnet-border)',
              marginBottom: '1.15rem',
            }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: '0.2rem' }}>
              De vuelta a la persona
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
              {step.humanTakeaway}
            </p>
          </div>

          {/* Enlaces cruzados con Aprende */}
          {step.relatedLessonIds.length > 0 && (
            <div style={{ marginBottom: '1.25rem' }}>
              <span
                className="eyebrow"
                style={{ display: 'block', marginBottom: '0.45rem' }}
              >
                Conceptos conectados en Aprende
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {step.relatedLessonIds.map((lid) => {
                  const lesson = LESSONS_BY_ID[lid]
                  if (!lesson) return null
                  return (
                    <button
                      key={lid}
                      type="button"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.84rem', padding: '0.45rem 0.85rem' }}
                      onClick={() => onOpenLesson(lid)}
                    >
                      <BookOpen size={15} />
                      {lesson.title}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Invitación opcional al cuaderno personal */}
          <div style={{ marginBottom: '1.35rem' }}>
            {!showNotebookInClosing ? (
              <button
                type="button"
                className="btn btn-garnet-outline"
                onClick={() => setShowNotebookInClosing(true)}
              >
                <Sparkles size={16} />
                Anotar una reflexión en mi cuaderno personal
              </button>
            ) : (
              <PersonalNotebook
                compact
                suggestedPrompt={step.reflectionPrompt}
                defaultTitle={`${clinicalCase.patientName} · ${chapter.title}`}
              />
            )}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.75rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-hairline)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onPrevStep}
              >
                <ArrowLeft size={17} />
                Revisar paso anterior
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => restartChapter(clinicalCase.id, chapter.id)}
              >
                <RotateCcw size={16} />
                Repetir este encuentro
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onFinishChapterAndNext}
            >
              {hasNextChapter
                ? `Ir al siguiente encuentro (${clinicalCase.chapters[chapterIndex + 1].title})`
                : 'Completar caso y volver a Historias'}
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
