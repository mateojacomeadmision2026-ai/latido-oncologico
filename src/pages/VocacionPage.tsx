import { Compass, GraduationCap, Sparkles, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PersonalNotebook } from '../components/notebook/PersonalNotebook'
import { useAppState } from '../context/useAppState'
import {
  VOCATION_REFLECTION_PROMPTS,
  VOCATION_SCENARIOS,
  VOCATION_SPECIALTIES,
} from '../data/vocationData'
import type { AppRoute } from '../lib/router'

interface VocacionPageProps {
  scenarioId?: string
  onNavigate: (route: AppRoute) => void
}

const PATHWAY_BADGE = {
  medicina: {
    label: 'Desde Medicina + especialidad',
    className: 'badge',
  },
  'otra-profesion-salud': {
    label: 'Equipo oncológico desde otra profesión de salud',
    className: 'badge badge-human',
  },
  interdisciplinaria: {
    label: 'Ámbito interdisciplinario de salud',
    className: 'badge badge-confirmed',
  },
} as const

export function VocacionPage({ scenarioId, onNavigate }: VocacionPageProps) {
  const { state, markVocationExplored } = useAppState()

  const activeScenario =
    VOCATION_SCENARIOS.find((s) => s.id === scenarioId) ?? VOCATION_SCENARIOS[0]

  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<string>(
    VOCATION_SPECIALTIES[0].id
  )
  const [selectedPrompt, setSelectedPrompt] = useState<string>(
    VOCATION_REFLECTION_PROMPTS[0]
  )

  useEffect(() => {
    markVocationExplored(selectedSpecialtyId)
  }, [selectedSpecialtyId, markVocationExplored])

  const activeSpecialty =
    VOCATION_SPECIALTIES.find((s) => s.id === selectedSpecialtyId) ??
    VOCATION_SPECIALTIES[0]

  const activePerspective = activeScenario.perspectives.find(
    (p) => p.specialtyId === activeSpecialty.id
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.85rem' }}>
      <div>
        <span className="eyebrow">
          Sección Vocación · {state.exploredVocationSpecialties.length}/
          {VOCATION_SPECIALTIES.length} roles explorados
        </span>
        <h1 style={{ fontSize: '2.05rem', marginTop: '0.2rem', marginBottom: '0.45rem' }}>
          Ocho miradas ante una misma persona
        </h1>
        <p style={{ color: 'var(--ink-secondary)', maxWidth: '72ch' }}>
          Dedicarse a la oncología no significa trabajar en soledad ni proviene de una única carrera universitaria. Elige una situación clínica y descubre qué pregunta y qué decisión le corresponden a cada integrante del equipo.
        </p>
      </div>

      {/* Aclaración explícita de caminos formativos y otras profesiones del equipo */}
      <section
        className="editorial-surface"
        style={{
          padding: '1.2rem 1.35rem',
          background: 'var(--bg-elevated)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
        }}
        aria-label="Caminos profesionales dentro del equipo oncológico"
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
            <GraduationCap size={18} style={{ color: 'var(--status-human-fg)' }} />
            <strong style={{ fontSize: '0.95rem' }}>Especialidades desde Medicina</strong>
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            Oncología médica, Oncología radioterápica, Cirugía oncológica, Hematología oncológica, Anatomía patológica y Medicina paliativa parten del título de Medicina seguido de residencia especializada.
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
            <Users size={18} style={{ color: 'var(--status-human-fg)' }} />
            <strong style={{ fontSize: '0.95rem' }}>
              Integrantes esenciales desde otras profesiones
            </strong>
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            <strong>Enfermería oncológica</strong> (desde Licenciatura en Enfermería) y <strong>Psicooncología</strong> (desde Psicología Clínica o de la Salud) integran el núcleo diario del equipo, junto a Trabajo Social, Farmacia Oncológica, Física Médica, Nutrición y Rehabilitación.
          </p>
        </div>
      </section>

      {/* Selector de una misma situación compartida */}
      <section aria-labelledby="voc-scenario-heading">
        <span className="eyebrow" style={{ display: 'block', marginBottom: '0.45rem' }}>
          Paso 1 · Elige una situación clínica
        </span>
        <div
          id="voc-scenario-heading"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))',
            gap: '0.65rem',
          }}
        >
          {VOCATION_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenario.id
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() =>
                  onNavigate({ section: 'vocacion', scenarioId: sc.id })
                }
                aria-pressed={active}
                style={{
                  padding: '0.9rem 1.05rem',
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
                <strong style={{ display: 'block', fontSize: '0.93rem', marginBottom: '0.25rem' }}>
                  {sc.title}
                </strong>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '0.88rem',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {sc.patientVoice}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Paso 2: Comparador de las 8 especialidades y profesiones sobre la situación activa */}
      <section className="encounter-workspace with-dossier" aria-label="Explorador de roles profesionales">
        {/* Lista de las 8 profesiones / especialidades */}
        <div className="editorial-surface" style={{ padding: '1.2rem' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '0.6rem' }}>
            Paso 2 · Toca cada rol del equipo ({VOCATION_SPECIALTIES.length})
          </span>
          <div
            role="tablist"
            aria-label="Profesionales del equipo oncológico"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '0.5rem',
            }}
          >
            {VOCATION_SPECIALTIES.map((sp) => {
              const isSelected = sp.id === activeSpecialty.id
              const isOtherProf = sp.pathwayCategory === 'otra-profesion-salud'
              return (
                <button
                  key={sp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSpecialtyId(sp.id)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '0.2rem',
                    minHeight: '54px',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '11px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    border: isSelected
                      ? '1.5px solid var(--accent-garnet)'
                      : '1px solid var(--border-hairline)',
                    background: isSelected
                      ? 'var(--accent-garnet-soft)'
                      : 'var(--bg-canvas)',
                  }}
                >
                  <strong style={{ fontSize: '0.9rem' }}>{sp.name}</strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    {isOtherProf
                      ? 'Otra profesión de ciencias de la salud'
                      : sp.pathwayCategory === 'interdisciplinaria'
                        ? 'Equipo interdisciplinario'
                        : 'Especialidad médica'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Ficha detallada de qué hace ese profesional en esta situación */}
        <article
          role="tabpanel"
          className="editorial-surface"
          style={{ padding: '1.45rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          aria-label={`Perspectiva de ${activeSpecialty.name}`}
        >
          <div>
            <span
              className={PATHWAY_BADGE[activeSpecialty.pathwayCategory].className}
              style={{ marginBottom: '0.45rem' }}
            >
              {PATHWAY_BADGE[activeSpecialty.pathwayCategory].label}
            </span>
            <h2 style={{ fontSize: '1.55rem', marginTop: '0.25rem' }}>
              {activeSpecialty.name}
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
              Formación base: <strong>{activeSpecialty.baseProfessionLabel}</strong>
            </p>
          </div>

          {activePerspective && (
            <div
              style={{
                padding: '1.05rem 1.15rem',
                borderRadius: '13px',
                background: 'var(--accent-garnet-soft)',
                border: '1px solid var(--accent-garnet-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
              }}
            >
              <span className="eyebrow">
                En esta situación ({activeScenario.title.split(':')[0]})
              </span>
              <div>
                <strong style={{ fontSize: '0.86rem', display: 'block', color: 'var(--status-human-fg)' }}>
                  ¿Qué pregunta le corresponde hacerse?
                </strong>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
                  «{activePerspective.keyQuestion}»
                </p>
              </div>
              <div>
                <strong style={{ fontSize: '0.86rem', display: 'block' }}>
                  Decisión o aporte al equipo:
                </strong>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-primary)' }}>
                  {activePerspective.keyDecisionOrContribution}
                </p>
              </div>
              <div style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                <strong>Coordina directamente con:</strong>{' '}
                {activePerspective.coordinatesWith}
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.9rem' }}>
            <div>
              <strong>Su papel general en oncología:</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>
                {activeSpecialty.teamRoleSummary}
              </span>
            </div>
            <div>
              <strong>Cómo es su día a día:</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>
                {activeSpecialty.everydayWork}
              </span>
            </div>
            <div>
              <strong>Suele resonar con:</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>
                {activeSpecialty.whoMightLoveIt}
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Preguntas de reflexión vocacional + Cuaderno personal local */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '1.35rem',
          alignItems: 'start',
        }}
        aria-label="Reflexión vocacional y cuaderno personal"
      >
        <div className="editorial-surface" style={{ padding: '1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
            <Compass size={18} style={{ color: 'var(--status-human-fg)' }} />
            <h2 style={{ fontSize: '1.28rem' }}>Preguntas para tu reflexión</h2>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: '0.9rem' }}>
            Selecciona cualquiera de estas preguntas para llevarla al cuaderno y escribir con calma lo que vas descubriendo sobre tu vocación.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {VOCATION_REFLECTION_PROMPTS.map((prompt, idx) => {
              const active = prompt === selectedPrompt
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPrompt(prompt)}
                  aria-pressed={active}
                  style={{
                    padding: '0.8rem 0.95rem',
                    borderRadius: '11px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    border: active
                      ? '1.5px solid var(--accent-garnet)'
                      : '1px solid var(--border-hairline)',
                    background: active
                      ? 'var(--accent-garnet-soft)'
                      : 'var(--bg-canvas)',
                    fontSize: '0.9rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--status-human-fg)',
                      marginBottom: '0.2rem',
                    }}
                  >
                    <Sparkles size={13} />
                    Pregunta {idx + 1}
                  </span>
                  <span style={{ display: 'block', fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
                    {prompt}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <PersonalNotebook suggestedPrompt={selectedPrompt} />
      </section>
    </div>
  )
}
