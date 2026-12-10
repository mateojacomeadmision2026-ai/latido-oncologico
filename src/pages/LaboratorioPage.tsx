import { ArrowRight, Box, CheckCircle2, HelpCircle, Microscope } from 'lucide-react'
import { TumorEnvironmentViewer } from '../components/lab/TumorEnvironmentViewer'
import { VirtualMicroscope } from '../components/lab/VirtualMicroscope'
import { CASES_BY_ID } from '../data/casesIndex'
import { MICROSCOPE_SLIDES, MICROSCOPE_SLIDE_LIST } from '../data/labData'
import type { AppRoute } from '../lib/router'
import type { MicroscopeSlideId } from '../types/content'

interface LaboratorioPageProps {
  tool: 'microscopio' | 'visor-3d'
  slideId?: MicroscopeSlideId
  onNavigate: (route: AppRoute) => void
}

export function LaboratorioPage({
  tool,
  slideId,
  onNavigate,
}: LaboratorioPageProps) {
  const activeSlide =
    (slideId && MICROSCOPE_SLIDES[slideId]) ||
    MICROSCOPE_SLIDES['elena-biopsia-mama']

  const linkedCase = activeSlide.caseId
    ? CASES_BY_ID[activeSlide.caseId]
    : undefined

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
        }}
      >
        <div>
          <span className="eyebrow">Sección Laboratorio · Observación guiada</span>
          <h1 style={{ fontSize: '2.05rem', marginTop: '0.2rem' }}>
            Tejido, arquitectura y entorno espacial
          </h1>
        </div>

        {/* Selector principal de instrumento */}
        <div
          role="tablist"
          aria-label="Instrumentos del laboratorio"
          style={{ display: 'inline-flex', gap: '0.45rem', flexWrap: 'wrap' }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={tool === 'microscopio'}
            className={
              tool === 'microscopio' ? 'btn btn-primary' : 'btn btn-secondary'
            }
            onClick={() =>
              onNavigate({
                section: 'laboratorio',
                tool: 'microscopio',
                slideId: activeSlide.id,
              })
            }
          >
            <Microscope size={17} />
            Microscopio virtual
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tool === 'visor-3d'}
            className={
              tool === 'visor-3d' ? 'btn btn-primary' : 'btn btn-secondary'
            }
            onClick={() =>
              onNavigate({
                section: 'laboratorio',
                tool: 'visor-3d',
              })
            }
          >
            <Box size={17} />
            Visor 3D · Entorno tumoral
          </button>
        </div>
      </div>

      {tool === 'microscopio' ? (
        <>
          {/* Selector de láminas didácticas */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '0.65rem',
            }}
          >
            {MICROSCOPE_SLIDE_LIST.map((s) => {
              const active = s.id === activeSlide.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      section: 'laboratorio',
                      tool: 'microscopio',
                      slideId: s.id,
                    })
                  }
                  aria-pressed={active}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: '13px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    border: active
                      ? '1.5px solid var(--accent-garnet)'
                      : '1px solid var(--border-hairline)',
                    background: active
                      ? 'var(--accent-garnet-soft)'
                      : 'var(--bg-surface)',
                  }}
                >
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                    {s.title}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {s.specimenType}
                  </span>
                </button>
              )
            })}
          </div>

          <VirtualMicroscope key={activeSlide.id} slide={activeSlide} />

          {/* Qué confirma la lámina vs qué preguntas quedan fuera del microscopio */}
          <section
            className="editorial-surface"
            style={{
              padding: '1.3rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '1.25rem',
            }}
            aria-label="Alcance diagnóstico de la lámina"
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 700,
                  color: 'var(--status-confirmed-fg)',
                  marginBottom: '0.45rem',
                }}
              >
                <CheckCircle2 size={17} />
                Qué confirma esta biopsia
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {activeSlide.whatBiopsyConfirms.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.3rem' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 700,
                  color: 'var(--status-pending-fg)',
                  marginBottom: '0.45rem',
                }}
              >
                <HelpCircle size={17} />
                Qué preguntas quedan abiertas para el equipo
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {activeSlide.whatRemainsOpen.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.3rem' }}>
                    {item}
                  </li>
                ))}
              </ul>

              {linkedCase && (
                <button
                  type="button"
                  className="btn btn-garnet-outline"
                  style={{ marginTop: '0.85rem' }}
                  onClick={() =>
                    onNavigate({
                      section: 'historias',
                      caseId: linkedCase.id,
                    })
                  }
                >
                  Ir a la historia de {linkedCase.patientName.split(' ')[0]}
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </section>
        </>
      ) : (
        <>
          <p style={{ color: 'var(--ink-secondary)', maxWidth: '72ch' }}>
            Este modelo espacial muestra en tres dimensiones por qué un tumor interactúa con su membrana basal de origen, el estroma de sostén, los vasos sanguíneos y linfáticos, y el infiltrado inmunitario. Puedes rotar, hacer zoom, activar o apagar capas y alternar en cualquier momento con la lámina espacial 2D.
          </p>
          <TumorEnvironmentViewer />
        </>
      )}
    </div>
  )
}
