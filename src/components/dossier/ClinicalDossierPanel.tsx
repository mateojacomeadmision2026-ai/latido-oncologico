import {
  CheckCircle2,
  FileText,
  HelpCircle,
  Lock,
  Microscope,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { GLOSSARY_TERMS } from '../../data/glossary'
import type {
  ClinicalCase,
  ClinicalFinding,
  EvidenceStatus,
  GlossaryTerm,
  MicroscopeSlideId,
} from '../../types/content'
import { ConsultableText } from '../common/ConsultableText'

interface ClinicalDossierPanelProps {
  clinicalCase: ClinicalCase
  unlockedFindingIds: string[]
  highlightedFindingId?: string
  onOpenMicroscopeSlide?: (slideId: MicroscopeSlideId) => void
  onOpenLesson?: (lessonId: string) => void
}

function getStatusBadge(status: EvidenceStatus) {
  switch (status) {
    case 'hallazgo-confirmado':
      return { label: 'Hallazgo confirmado', className: 'badge badge-confirmed' }
    case 'sospecha-en-estudio':
      return { label: 'Sospecha / En estudio', className: 'badge badge-pending' }
    case 'prioridad-humana':
      return { label: 'Contexto y objetivos', className: 'badge badge-human' }
  }
}

export function ClinicalDossierPanel({
  clinicalCase,
  unlockedFindingIds,
  highlightedFindingId,
  onOpenMicroscopeSlide,
  onOpenLesson,
}: ClinicalDossierPanelProps) {
  const unlockedFindings = clinicalCase.findings.filter((f) =>
    unlockedFindingIds.includes(f.id)
  )
  const lockedCount = clinicalCase.findings.length - unlockedFindings.length

  const [manualSelection, setManualSelection] = useState<{
    id: string
    contextHighlight?: string
  } | null>(null)
  const [selectedChipTerm, setSelectedChipTerm] = useState<GlossaryTerm | null>(
    null
  )

  const effectiveSelectedId =
    manualSelection &&
    manualSelection.contextHighlight === highlightedFindingId &&
    unlockedFindingIds.includes(manualSelection.id)
      ? manualSelection.id
      : highlightedFindingId && unlockedFindingIds.includes(highlightedFindingId)
        ? highlightedFindingId
        : (unlockedFindings[unlockedFindings.length - 1]?.id ??
            clinicalCase.findings[0].id)

  const activeFinding: ClinicalFinding | undefined =
    unlockedFindings.find((f) => f.id === effectiveSelectedId) ??
    unlockedFindings[0]

  return (
    <aside
      className="editorial-surface"
      aria-label={`Expediente clínico de ${clinicalCase.patientName}`}
      style={{ padding: '1.2rem' }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.85rem',
        }}
      >
        <div>
          <span className="eyebrow">Expediente educativo ficticio</span>
          <h2 style={{ fontSize: '1.22rem', marginTop: '0.15rem' }}>
            {clinicalCase.patientName} · {clinicalCase.age} años
          </h2>
        </div>
        <span className="badge" title="Documentos desbloqueados en la historia">
          <FileText size={14} />
          {unlockedFindings.length}/{clinicalCase.findings.length}
        </span>
      </div>

      {/* Selector de documentos por etapas */}
      <div
        role="tablist"
        aria-label="Documentos del expediente por etapas"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
          marginBottom: '1rem',
        }}
      >
        {unlockedFindings.map((finding) => {
          const isSelected = activeFinding?.id === finding.id
          const status = getStatusBadge(finding.evidenceStatus)
          return (
            <button
              key={finding.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setManualSelection({
                  id: finding.id,
                  contextHighlight: highlightedFindingId,
                })
                setSelectedChipTerm(null)
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '0.25rem',
                padding: '0.7rem 0.85rem',
                minHeight: '52px',
                borderRadius: '11px',
                textAlign: 'left',
                cursor: 'pointer',
                border: isSelected
                  ? '1.5px solid var(--accent-garnet)'
                  : '1px solid var(--border-hairline)',
                background: isSelected
                  ? 'var(--accent-garnet-soft)'
                  : 'var(--bg-canvas)',
                transition: 'background-color var(--transition-fast)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    fontWeight: 600,
                    color: 'var(--ink-muted)',
                  }}
                >
                  {finding.code} · {finding.narrativeDate}
                </span>
                <span className={status.className} style={{ fontSize: '0.7rem' }}>
                  {status.label}
                </span>
              </div>
              <span
                style={{
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: 'var(--ink-primary)',
                }}
              >
                {finding.title}
              </span>
            </button>
          )
        })}

        {lockedCount > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 0.8rem',
              borderRadius: '10px',
              border: '1px dashed var(--border-strong)',
              color: 'var(--ink-muted)',
              fontSize: '0.8rem',
            }}
          >
            <Lock size={14} />
            <span>
              {lockedCount === 1
                ? '1 documento adicional se desbloquea más adelante en la historia.'
                : `${lockedCount} documentos adicionales se desbloquean en los siguientes encuentros.`}
            </span>
          </div>
        )}
      </div>

      {/* Vista de lectura del documento activo */}
      {activeFinding && (
        <div
          role="tabpanel"
          aria-label={activeFinding.title}
          style={{
            padding: '1rem',
            borderRadius: '14px',
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-hairline)',
          }}
        >
          <div style={{ marginBottom: '0.8rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                alignItems: 'center',
                marginBottom: '0.35rem',
              }}
            >
              <span className="eyebrow">{activeFinding.code}</span>
              <span aria-hidden="true">·</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {activeFinding.narrativeDate}
              </span>
            </div>
            <h3 style={{ fontSize: '1.12rem', marginBottom: '0.3rem' }}>
              {activeFinding.title}
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              Firmado por: <strong>{activeFinding.fictionalAuthor.name}</strong> ({activeFinding.fictionalAuthor.role}) · {activeFinding.fictionalAuthor.service}
            </p>
          </div>

          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--ink-secondary)',
              padding: '0.65rem 0.8rem',
              background: 'var(--bg-surface)',
              borderRadius: '9px',
              border: '1px solid var(--border-hairline)',
              marginBottom: '0.9rem',
            }}
          >
            {activeFinding.summary}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {activeFinding.blocks.map((block) => (
              <div key={block.label}>
                <h4
                  style={{
                    margin: '0 0 0.25rem',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {block.label}
                </h4>
                <ConsultableText
                  text={block.content}
                  termIds={activeFinding.termIds}
                  onOpenLesson={onOpenLesson}
                />
              </div>
            ))}
          </div>

          {/* Términos consultables directos del documento */}
          {activeFinding.termIds.length > 0 && (
            <div
              style={{
                marginTop: '0.95rem',
                paddingTop: '0.8rem',
                borderTop: '1px solid var(--border-hairline)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--ink-muted)',
                  marginBottom: '0.45rem',
                }}
              >
                <Sparkles size={13} />
                Glosario rápido de este documento:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {activeFinding.termIds.map((tid) => {
                  const term = GLOSSARY_TERMS[tid]
                  if (!term) return null
                  const active = selectedChipTerm?.id === term.id
                  return (
                    <button
                      key={tid}
                      type="button"
                      onClick={() =>
                        setSelectedChipTerm((prev) =>
                          prev?.id === term.id ? null : term
                        )
                      }
                      aria-expanded={active}
                      style={{
                        minHeight: '36px',
                        padding: '0.3rem 0.65rem',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: active
                          ? '1.5px solid var(--accent-garnet)'
                          : '1px solid var(--border-strong)',
                        background: active
                          ? 'var(--accent-garnet-soft)'
                          : 'var(--bg-surface)',
                        color: active
                          ? 'var(--status-human-fg)'
                          : 'var(--ink-primary)',
                      }}
                    >
                      {term.term}
                    </button>
                  )
                })}
              </div>

              {selectedChipTerm && (
                <div
                  style={{
                    marginTop: '0.6rem',
                    padding: '0.8rem',
                    borderRadius: '10px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--accent-garnet-border)',
                    fontSize: '0.85rem',
                  }}
                >
                  <strong style={{ color: 'var(--status-human-fg)' }}>
                    {selectedChipTerm.term}:
                  </strong>{' '}
                  {selectedChipTerm.plainDefinition}
                  <p style={{ marginTop: '0.35rem', color: 'var(--ink-secondary)' }}>
                    <em>Clave clínica:</em> {selectedChipTerm.whyItMatters}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Lo que confirma vs lo que queda abierto */}
          <div
            style={{
              marginTop: '0.95rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border-hairline)',
              display: 'grid',
              gap: '0.7rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--status-confirmed-fg)',
                  marginBottom: '0.25rem',
                }}
              >
                <CheckCircle2 size={15} />
                Qué aporta este documento
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.15rem',
                  fontSize: '0.84rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                {activeFinding.whatItConfirms.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.2rem' }}>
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
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--status-pending-fg)',
                  marginBottom: '0.25rem',
                }}
              >
                <HelpCircle size={15} />
                Preguntas que siguen abiertas
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.15rem',
                  fontSize: '0.84rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                {activeFinding.whatRemainsOpen.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.2rem' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activeFinding.linkedMicroscopeSlideId && onOpenMicroscopeSlide && (
            <button
              type="button"
              className="btn btn-garnet-outline"
              style={{ width: '100%', marginTop: '0.95rem' }}
              onClick={() =>
                onOpenMicroscopeSlide(activeFinding.linkedMicroscopeSlideId!)
              }
            >
              <Microscope size={17} />
              Explorar lámina didáctica en Laboratorio
            </button>
          )}
        </div>
      )}
    </aside>
  )
}
