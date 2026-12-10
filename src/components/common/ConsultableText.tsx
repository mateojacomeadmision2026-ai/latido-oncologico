import { BookOpen, X } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import { GLOSSARY_TERMS } from '../../data/glossary'
import type { GlossaryTerm } from '../../types/content'

interface ConsultableTextProps {
  text: string
  termIds: string[]
  onOpenLesson?: (lessonId: string) => void
}

interface TextSegment {
  text: string
  term?: GlossaryTerm
}

export function ConsultableText({
  text,
  termIds,
  onOpenLesson,
}: ConsultableTextProps) {
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null)

  const segments = useMemo<TextSegment[]>(() => {
    const candidateTerms = termIds
      .map((id) => GLOSSARY_TERMS[id])
      .filter((t): t is GlossaryTerm => Boolean(t))

    if (candidateTerms.length === 0) {
      return [{ text }]
    }

    const phraseMap = new Map<string, GlossaryTerm>()
    for (const term of candidateTerms) {
      phraseMap.set(term.term.toLowerCase(), term)
      for (const alias of term.aliases ?? []) {
        phraseMap.set(alias.toLowerCase(), term)
      }
    }

    const phrases = Array.from(phraseMap.keys()).sort(
      (a, b) => b.length - a.length
    )
    if (phrases.length === 0) return [{ text }]

    const escaped = phrases.map((p) =>
      p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    )
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi')

    const parts = text.split(regex)
    const seenTerms = new Set<string>()
    const result: TextSegment[] = []

    for (const part of parts) {
      if (!part) continue
      const matched = phraseMap.get(part.toLowerCase())
      if (matched && !seenTerms.has(matched.id)) {
        seenTerms.add(matched.id)
        result.push({ text: part, term: matched })
      } else {
        result.push({ text: part })
      }
    }

    return result
  }, [text, termIds])

  return (
    <div>
      <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: 'var(--ink-primary)' }}>
        {segments.map((seg, idx) =>
          seg.term ? (
            <button
              key={`${seg.term.id}-${idx}`}
              type="button"
              className="term-inline-btn"
              onClick={() =>
                setActiveTerm((prev) =>
                  prev?.id === seg.term?.id ? null : (seg.term ?? null)
                )
              }
              aria-expanded={activeTerm?.id === seg.term.id}
              title={`Consultar término: ${seg.term.term}`}
            >
              {seg.text}
            </button>
          ) : (
            <Fragment key={idx}>{seg.text}</Fragment>
          )
        )}
      </p>

      {activeTerm && (
        <div
          role="region"
          aria-label={`Definición de ${activeTerm.term}`}
          style={{
            marginTop: '0.75rem',
            padding: '0.9rem 1rem',
            borderRadius: '12px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--accent-garnet-border)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '0.75rem',
              marginBottom: '0.35rem',
            }}
          >
            <strong style={{ fontSize: '0.92rem', color: 'var(--status-human-fg)' }}>
              {activeTerm.term}
            </strong>
            <button
              type="button"
              onClick={() => setActiveTerm(null)}
              aria-label="Cerrar definición"
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '0.25rem',
                minWidth: '44px',
                minHeight: '44px',
                display: 'inline-grid',
                placeItems: 'center',
                color: 'var(--ink-muted)',
              }}
            >
              <X size={16} />
            </button>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)', marginBottom: '0.4rem' }}>
            {activeTerm.plainDefinition}
          </p>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            <strong>Por qué importa:</strong> {activeTerm.whyItMatters}
          </p>
          {activeTerm.relatedLessonId && onOpenLesson && (
            <button
              type="button"
              className="btn btn-ghost"
              style={{
                marginTop: '0.45rem',
                minHeight: '44px',
                padding: '0.4rem 0.75rem',
                fontSize: '0.82rem',
                color: 'var(--status-human-fg)',
              }}
              onClick={() => onOpenLesson(activeTerm.relatedLessonId!)}
            >
              <BookOpen size={15} />
              Profundizar en Aprende
            </button>
          )}
        </div>
      )}
    </div>
  )
}
