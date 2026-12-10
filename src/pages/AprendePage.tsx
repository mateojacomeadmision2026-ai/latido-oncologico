import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Link2,
  ShieldCheck,
} from 'lucide-react'
import { useEffect } from 'react'
import { useAppState } from '../context/useAppState'
import { CASES_BY_ID } from '../data/casesIndex'
import { LEARNING_ROUTES, LESSONS, LESSONS_BY_ID } from '../data/lessonsData'
import type { AppRoute } from '../lib/router'
import type { LearningRouteId } from '../types/content'

interface AprendePageProps {
  routeId?: LearningRouteId
  lessonId?: string
  onNavigate: (route: AppRoute) => void
}

export function AprendePage({
  routeId,
  lessonId,
  onNavigate,
}: AprendePageProps) {
  const {
    state,
    markLessonReviewed,
    toggleLessonDeepened,
    answerLessonQuiz,
  } = useAppState()

  const activeLesson =
    (lessonId && LESSONS_BY_ID[lessonId]) ||
    (routeId && LESSONS.find((l) => l.routeId === routeId)) ||
    LESSONS[0]

  const activeRouteId: LearningRouteId = activeLesson.routeId
  const lessonsInRoute = LESSONS.filter((l) => l.routeId === activeRouteId)

  useEffect(() => {
    markLessonReviewed(activeLesson.id)
  }, [activeLesson.id, markLessonReviewed])

  const isDeepOpen = state.deepenedLessonIds.includes(activeLesson.id)
  const quizAnswer = state.lessonQuizAnswers[activeLesson.id]
  const selectedQuizOpt = activeLesson.comprehensionQuestion.options.find(
    (o) => o.id === quizAnswer?.selectedOptionId
  )
  const relatedCase = CASES_BY_ID[activeLesson.caseExample.caseId]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <span className="eyebrow">
          Sección Aprende · {state.reviewedLessonIds.length}/{LESSONS.length} lecciones exploradas
        </span>
        <h1 style={{ fontSize: '2.05rem', marginTop: '0.2rem', marginBottom: '0.4rem' }}>
          Fundamentos con fuentes verificadas
        </h1>
        <p style={{ color: 'var(--ink-secondary)', maxWidth: '72ch' }}>
          Cada lección parte de una idea central clara, ofrece una capa de profundización, conecta con las historias clínicas e incluye sus fuentes institucionales consultadas.
        </p>
      </div>

      {/* Pestañas de las 5 rutas temáticas */}
      <nav
        aria-label="Rutas temáticas de aprendizaje"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
          gap: '0.55rem',
        }}
      >
        {LEARNING_ROUTES.map((r) => {
          const isCurrent = r.id === activeRouteId
          const routeLessons = LESSONS.filter((l) => l.routeId === r.id)
          const completedInRoute = routeLessons.filter((l) =>
            state.reviewedLessonIds.includes(l.id)
          ).length
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                const first = routeLessons[0]
                onNavigate({
                  section: 'aprende',
                  routeId: r.id,
                  lessonId: first?.id,
                })
              }}
              aria-current={isCurrent ? 'true' : undefined}
              style={{
                padding: '0.8rem 0.95rem',
                borderRadius: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                border: isCurrent
                  ? '1.5px solid var(--accent-garnet)'
                  : '1px solid var(--border-hairline)',
                background: isCurrent
                  ? 'var(--accent-garnet-soft)'
                  : 'var(--bg-surface)',
              }}
            >
              <span className="eyebrow">
                Ruta {r.order} · {completedInRoute}/{routeLessons.length}
              </span>
              <strong style={{ display: 'block', fontSize: '0.92rem', marginTop: '0.15rem' }}>
                {r.title}
              </strong>
            </button>
          )
        })}
      </nav>

      {/* Diseño a dos columnas en iPad horizontal: índice de la ruta + artículo científico-educativo */}
      <div className="encounter-workspace with-dossier">
        {/* Columna principal: artículo de la lección */}
        <article
          className="editorial-surface"
          style={{ padding: '1.6rem' }}
          aria-labelledby="lesson-main-title"
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.45rem',
            }}
          >
            <span className="eyebrow">
              {LEARNING_ROUTES.find((r) => r.id === activeRouteId)?.title} · Lectura ~
              {activeLesson.readingMinutes} min
            </span>
            {quizAnswer?.isCorrect && (
              <span className="badge badge-confirmed">
                <CheckCircle2 size={13} />
                Comprensión verificada
              </span>
            )}
          </div>

          <h2 id="lesson-main-title" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>
            {activeLesson.title}
          </h2>

          {/* Idea central destacada */}
          <div
            style={{
              padding: '1.05rem 1.2rem',
              borderRadius: '13px',
              background: 'var(--accent-garnet-soft)',
              borderLeft: '4px solid var(--accent-garnet)',
              marginBottom: '1.3rem',
            }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: '0.2rem' }}>
              Idea central
            </span>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                lineHeight: 1.55,
              }}
            >
              {activeLesson.centralIdea}
            </p>
          </div>

          {/* Capa inicial */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.3rem' }}>
            <span className="eyebrow">Capa inicial · Para empezar con claridad</span>
            {activeLesson.initialLayer.map((para, idx) => (
              <p key={idx} style={{ fontSize: '1rem', lineHeight: 1.68 }}>
                {para}
              </p>
            ))}
          </div>

          {/* Capa de profundización conmutable */}
          <div
            style={{
              marginBottom: '1.35rem',
              borderRadius: '14px',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-canvas)',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => toggleLessonDeepened(activeLesson.id)}
              aria-expanded={isDeepOpen}
              style={{
                width: '100%',
                minHeight: '52px',
                padding: '0.85rem 1.1rem',
                background: 'transparent',
                border: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                cursor: 'pointer',
                textAlign: 'left',
                fontWeight: 700,
              }}
            >
              <span>{activeLesson.deepLayer.heading}</span>
              {isDeepOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {isDeepOpen && (
              <div
                style={{
                  padding: '0 1.1rem 1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  borderTop: '1px solid var(--border-hairline)',
                }}
              >
                {activeLesson.deepLayer.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--ink-secondary)',
                      marginTop: idx === 0 ? '0.85rem' : 0,
                    }}
                  >
                    {p}
                  </p>
                ))}
                <div
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: '10px',
                    background: 'var(--bg-elevated)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {activeLesson.deepLayer.keyDistinction}
                </div>
              </div>
            )}
          </div>

          {/* Ejemplo vivo conectado con los casos */}
          <div
            style={{
              padding: '1.05rem 1.2rem',
              borderRadius: '13px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-hairline)',
              marginBottom: '1.35rem',
            }}
          >
            <span className="eyebrow">Ejemplo en nuestras historias</span>
            <h3 style={{ fontSize: '1.12rem', margin: '0.2rem 0 0.35rem' }}>
              {activeLesson.caseExample.title}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginBottom: '0.75rem' }}>
              {activeLesson.caseExample.narrativeBridge}
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ minHeight: '40px', padding: '0.4rem 0.8rem', fontSize: '0.84rem' }}
              onClick={() =>
                onNavigate({
                  section: 'historias',
                  caseId: relatedCase.id,
                  chapterId: activeLesson.caseExample.chapterId,
                })
              }
            >
              Ver en el caso de {relatedCase.patientName.split(' ')[0]}
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Pregunta de comprensión */}
          <div
            style={{
              padding: '1.2rem',
              borderRadius: '14px',
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-strong)',
              marginBottom: '1.4rem',
            }}
          >
            <span className="eyebrow">Pregunta de comprensión</span>
            <h3 style={{ fontSize: '1.12rem', margin: '0.25rem 0 0.85rem' }}>
              {activeLesson.comprehensionQuestion.prompt}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {activeLesson.comprehensionQuestion.options.map((opt) => {
                const chosen = quizAnswer?.selectedOptionId === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      answerLessonQuiz(activeLesson.id, opt.id, opt.isCorrect)
                    }
                    aria-pressed={chosen}
                    style={{
                      padding: '0.8rem 0.95rem',
                      borderRadius: '10px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      border: chosen
                        ? '1.5px solid var(--accent-garnet)'
                        : '1px solid var(--border-hairline)',
                      background: chosen
                        ? 'var(--accent-garnet-soft)'
                        : 'var(--bg-surface)',
                      fontWeight: chosen ? 600 : 400,
                    }}
                  >
                    {opt.text}
                  </button>
                )
              })}
            </div>

            {selectedQuizOpt && (
              <div
                role="status"
                style={{
                  marginTop: '0.8rem',
                  padding: '0.8rem 0.95rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  background: selectedQuizOpt.isCorrect
                    ? 'var(--status-confirmed-bg)'
                    : 'var(--status-pending-bg)',
                  color: selectedQuizOpt.isCorrect
                    ? 'var(--status-confirmed-fg)'
                    : 'var(--status-pending-fg)',
                  border: `1px solid ${
                    selectedQuizOpt.isCorrect
                      ? 'var(--status-confirmed-border)'
                      : 'var(--status-pending-border)'
                  }`,
                }}
              >
                {selectedQuizOpt.feedback}
              </div>
            )}
          </div>

          {/* Fuentes institucionales verificadas */}
          <div
            style={{
              paddingTop: '1.1rem',
              borderTop: '1px solid var(--border-hairline)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '0.65rem',
              }}
            >
              <ShieldCheck size={17} style={{ color: 'var(--status-confirmed-fg)' }} />
              <span className="eyebrow">
                Fuentes institucionales verificadas de esta lección
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {activeLesson.sources.map((src) => (
                <div
                  key={src.id}
                  style={{
                    padding: '0.8rem 0.95rem',
                    borderRadius: '11px',
                    background: 'var(--bg-canvas)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: '0.84rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '0.4rem',
                      marginBottom: '0.25rem',
                    }}
                  >
                    <strong>
                      {src.title} · {src.institution}
                    </strong>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      Consultado: {src.consultedAt}
                    </span>
                  </div>
                  <p style={{ color: 'var(--ink-secondary)', marginBottom: '0.4rem' }}>
                    {src.supportsSummary}
                  </p>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      color: 'var(--status-human-fg)',
                      fontWeight: 600,
                      textDecoration: 'underline',
                      wordBreak: 'break-all',
                    }}
                  >
                    Abrir recurso oficial
                    <ExternalLink size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Columna lateral: lecciones de esta ruta y enlaces cruzados */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="editorial-surface" style={{ padding: '1.15rem' }}>
            <span className="eyebrow" style={{ display: 'block', marginBottom: '0.55rem' }}>
              Lecciones en esta ruta
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {lessonsInRoute.map((l) => {
                const isSelected = l.id === activeLesson.id
                const reviewed = state.reviewedLessonIds.includes(l.id)
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() =>
                      onNavigate({
                        section: 'aprende',
                        routeId: l.routeId,
                        lessonId: l.id,
                      })
                    }
                    aria-current={isSelected ? 'page' : undefined}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      minHeight: '46px',
                      padding: '0.6rem 0.8rem',
                      borderRadius: '10px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      border: isSelected
                        ? '1.5px solid var(--accent-garnet)'
                        : '1px solid var(--border-hairline)',
                      background: isSelected
                        ? 'var(--accent-garnet-soft)'
                        : 'var(--bg-canvas)',
                      fontWeight: isSelected ? 700 : 500,
                      fontSize: '0.88rem',
                    }}
                  >
                    <span>{l.title}</span>
                    {reviewed && (
                      <CheckCircle2
                        size={15}
                        style={{ color: 'var(--status-confirmed-fg)', flexShrink: 0 }}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {activeLesson.crossLinkedLessonIds.length > 0 && (
            <div className="editorial-surface" style={{ padding: '1.15rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  marginBottom: '0.55rem',
                }}
              >
                <Link2 size={15} style={{ color: 'var(--status-human-fg)' }} />
                <span className="eyebrow">Enlaces cruzados entre conceptos</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {activeLesson.crossLinkedLessonIds.map((cid) => {
                  const linked = LESSONS_BY_ID[cid]
                  if (!linked) return null
                  return (
                    <button
                      key={cid}
                      type="button"
                      className="btn btn-secondary"
                      style={{
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        fontSize: '0.85rem',
                      }}
                      onClick={() =>
                        onNavigate({
                          section: 'aprende',
                          routeId: linked.routeId,
                          lessonId: linked.id,
                        })
                      }
                    >
                      <BookOpen size={15} style={{ flexShrink: 0 }} />
                      <span>{linked.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
