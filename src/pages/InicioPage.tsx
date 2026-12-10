import {
  ArrowRight,
  BookOpen,
  Clock,
  Compass,
  Microscope,
  Play,
  Sparkles,
} from 'lucide-react'
import { useAppState } from '../context/useAppState'
import { ALL_CASES, CASES_BY_ID } from '../data/casesIndex'
import { ILLUSTRATIONS } from '../data/illustrations'
import { LESSONS } from '../data/lessonsData'
import type { AppRoute } from '../lib/router'

interface InicioPageProps {
  onNavigate: (route: AppRoute) => void
}

export function InicioPage({ onNavigate }: InicioPageProps) {
  const { state } = useAppState()
  const active = state.activeSession

  const activeCase = active ? CASES_BY_ID[active.caseId] : null
  const activeChapter = activeCase?.chapters.find(
    (ch) => ch.id === active?.chapterId
  )

  const totalChaptersCompleted = Object.values(state.cases).reduce(
    (acc, c) => acc + c.completedChapterIds.length,
    0
  )
  const totalChaptersAvailable = ALL_CASES.reduce(
    (acc, c) => acc + c.chapters.length,
    0
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
      {/* Portada principal tipo revista científica + acción inmediata */}
      <section className="hero-editorial" aria-labelledby="inicio-hero-title">
        <div>
          <span className="eyebrow">
            Cuaderno interactivo de observación oncológica · Primera edición
          </span>
          <h1 id="inicio-hero-title" className="hero-title">
            Acompaña a un equipo oncológico desde la conversación humana hasta el tejido.
          </h1>
          <p className="hero-lead">
            En <strong>Latido Oncológico</strong> ocupas la silla de estudiante observador: escuchas qué le importa a cada persona fuera del hospital, exploras biopsias al microscopio, deliberas en el comité de tumores y vuelves a consulta para conversar con claridad y empatía.
          </p>

          <div className="hero-cta-row">
            {active && activeCase && activeChapter ? (
              <>
                <button
                  type="button"
                  id="cta-continue-story"
                  className="btn btn-primary"
                  onClick={() =>
                    onNavigate({
                      section: 'historias',
                      caseId: active.caseId,
                      chapterId: active.chapterId,
                    })
                  }
                >
                  <Play size={17} />
                  Continuar: {activeCase.patientName.split(' ')[0]} ·{' '}
                  {activeChapter.title} (Paso {active.stepIndex + 1} de{' '}
                  {activeChapter.steps.length})
                </button>
                <button
                  type="button"
                  id="cta-all-stories"
                  className="btn btn-secondary"
                  onClick={() => onNavigate({ section: 'historias' })}
                >
                  Ver los tres casos
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  id="cta-start-elena"
                  className="btn btn-primary"
                  onClick={() =>
                    onNavigate({
                      section: 'historias',
                      caseId: 'elena',
                      chapterId: 'consulta',
                    })
                  }
                >
                  <Play size={17} />
                  Entrar a consulta con Elena
                </button>
                <button
                  type="button"
                  id="cta-open-lab"
                  className="btn btn-secondary"
                  onClick={() =>
                    onNavigate({
                      section: 'laboratorio',
                      tool: 'microscopio',
                      slideId: 'elena-biopsia-mama',
                    })
                  }
                >
                  <Microscope size={17} />
                  Abrir microscopio virtual
                </button>
              </>
            )}
          </div>

          <p
            style={{
              marginTop: '1rem',
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
            }}
          >
            Sin cuentas, sin suscripciones ni inteligencia artificial. Progreso guardado automáticamente en este dispositivo.
          </p>
        </div>

        <figure className="hero-figure">
          <img
            src={ILLUSTRATIONS.equipo}
            alt="Ilustración editorial de cuatro integrantes de un equipo oncológico multidisciplinario revisando láminas y notas alrededor de una mesa de madera."
          />
          <figcaption className="hero-figcaption">
            Del consultorio a patología, del comité de regreso a la persona: ninguna especialidad cuida sola.
          </figcaption>
        </figure>
      </section>

      {/* Los tres casos de la primera edición */}
      <section aria-labelledby="casos-edicion-heading">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '0.75rem',
            marginBottom: '1.15rem',
          }}
        >
          <div>
            <span className="eyebrow">Historias clínicas educativas</span>
            <h2 id="casos-edicion-heading" style={{ fontSize: '1.7rem', marginTop: '0.2rem' }}>
              Tres personas, tres maneras de acompañar
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onNavigate({ section: 'historias' })}
          >
            Ver índice completo de capítulos
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="cases-grid">
          {ALL_CASES.map((c) => {
            const prog = state.cases[c.id]
            const completedCount = prog.completedChapterIds.length
            const nextChapter =
              c.chapters.find((ch) => !prog.completedChapterIds.includes(ch.id)) ??
              c.chapters[0]

            return (
              <article key={c.id} className="case-card">
                <div className="case-card-media">
                  <img
                    src={ILLUSTRATIONS[c.illustrationKey]}
                    alt={c.illustrationAlt}
                    loading="lazy"
                  />
                </div>
                <div className="case-card-body">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <span className="eyebrow">
                      {c.patientName.split(' ')[0]} · {c.age} años
                    </span>
                    <span className="badge" style={{ fontSize: '0.73rem' }}>
                      <Clock size={12} />~{c.estimatedTotalMinutes} min ·{' '}
                      {c.chapters.length} encuentros
                    </span>
                  </div>

                  <h3 className="case-quote">«{c.tagline}»</h3>

                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', flex: 1 }}>
                    {c.outsideHospitalAnchor}
                  </p>

                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--ink-muted)',
                      paddingTop: '0.5rem',
                      borderTop: '1px solid var(--border-hairline)',
                    }}
                  >
                    Progreso: <strong>{completedCount}</strong> de{' '}
                    <strong>{c.chapters.length}</strong> encuentros completados
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      id={`enter-case-${c.id}`}
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                      onClick={() =>
                        onNavigate({
                          section: 'historias',
                          caseId: c.id,
                          chapterId: nextChapter.id,
                        })
                      }
                    >
                      {completedCount === 0
                        ? `Entrar a ${nextChapter.title.replace(/^\d+\.\s*/, '')}`
                        : completedCount === c.chapters.length
                          ? 'Volver a recorrer'
                          : `Retomar ${nextChapter.title}`}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        onNavigate({ section: 'historias', caseId: c.id })
                      }
                      aria-label={`Ver capítulos y expediente de ${c.patientName}`}
                    >
                      Capítulos
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Accesos directos a Laboratorio, Aprende y Vocación + registro sereno de comprensión */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
          gap: '1.15rem',
        }}
        aria-label="Espacios de aprendizaje y recorrido personal"
      >
        <div className="editorial-surface" style={{ padding: '1.3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <Microscope size={19} style={{ color: 'var(--status-human-fg)' }} />
            <h3 style={{ fontSize: '1.18rem' }}>Laboratorio visual</h3>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '0.95rem' }}>
            Explora tres láminas histológicas didácticas con zoom continuo e inmunohistoquímica, y recorre en 3D (o lámina 2D por capas) el entorno tumoral.
          </p>
          <button
            type="button"
            className="btn btn-garnet-outline"
            onClick={() =>
              onNavigate({ section: 'laboratorio', tool: 'microscopio' })
            }
          >
            Ir al Laboratorio
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="editorial-surface" style={{ padding: '1.3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <BookOpen size={19} style={{ color: 'var(--status-human-fg)' }} />
            <h3 style={{ fontSize: '1.18rem' }}>Ruta Aprende</h3>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '0.95rem' }}>
            Once lecciones con capa inicial y de profundización respaldadas por fuentes de NCI, OMS e IARC/OPS. Has repasado{' '}
            <strong>{state.reviewedLessonIds.length}</strong> de{' '}
            <strong>{LESSONS.length}</strong> conceptos.
          </p>
          <button
            type="button"
            className="btn btn-garnet-outline"
            onClick={() => onNavigate({ section: 'aprende' })}
          >
            Explorar conceptos
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="editorial-surface" style={{ padding: '1.3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <Compass size={19} style={{ color: 'var(--status-human-fg)' }} />
            <h3 style={{ fontSize: '1.18rem' }}>Vocación y cuaderno</h3>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '0.95rem' }}>
            Compara qué pregunta responde cada una de las ocho profesiones y especialidades del equipo oncológico. Llevas{' '}
            <strong>{totalChaptersCompleted}/{totalChaptersAvailable}</strong> encuentros y{' '}
            <strong>{state.notebook.length}</strong>{' '}
            {state.notebook.length === 1 ? 'reflexión escrita' : 'reflexiones escritas'}.
          </p>
          <button
            type="button"
            className="btn btn-garnet-outline"
            onClick={() => onNavigate({ section: 'vocacion' })}
          >
            <Sparkles size={16} />
            Descubrir roles y cuaderno
          </button>
        </div>
      </section>
    </div>
  )
}
