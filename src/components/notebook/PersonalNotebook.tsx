import { Check, Edit3, NotebookPen, ShieldAlert, Trash2, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useAppState } from '../../context/useAppState'
import type { NotebookEntry } from '../../types/state'

interface PersonalNotebookProps {
  suggestedPrompt?: string
  defaultTitle?: string
  compact?: boolean
}

export function PersonalNotebook({
  suggestedPrompt,
  defaultTitle = '',
  compact = false,
}: PersonalNotebookProps) {
  const { state, storageHealth, saveNotebookEntry, deleteNotebookEntry } =
    useAppState()

  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState(defaultTitle)
  const [content, setContent] = useState('')
  const [editingPrompt, setEditingPrompt] = useState<string | undefined>(
    undefined
  )
  const [justSavedMsg, setJustSavedMsg] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const activePrompt = editingId ? editingPrompt : suggestedPrompt

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    saveNotebookEntry({
      id: editingId ?? undefined,
      title: title.trim() || defaultTitle.trim() || 'Reflexión de aprendizaje',
      promptOrigin: activePrompt,
      content: content.trim(),
    })

    setEditingId(null)
    setTitle('')
    setContent('')
    setEditingPrompt(undefined)
    setJustSavedMsg(
      editingId
        ? 'Reflexión actualizada en este navegador.'
        : 'Reflexión guardada en tu cuaderno local.'
    )
    setTimeout(() => setJustSavedMsg(null), 3500)
  }

  const startEdit = (entry: NotebookEntry) => {
    setEditingId(entry.id)
    setTitle(entry.title)
    setContent(entry.content)
    setEditingPrompt(entry.promptOrigin)
    setConfirmDeleteId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setTitle('')
    setContent('')
    setEditingPrompt(undefined)
  }

  return (
    <section
      className="editorial-surface"
      aria-label="Cuaderno personal de reflexiones"
      style={{ padding: compact ? '1.15rem' : '1.5rem' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.55rem',
          marginBottom: '0.6rem',
        }}
      >
        <NotebookPen size={20} style={{ color: 'var(--status-human-fg)' }} />
        <h3 style={{ fontSize: '1.22rem' }}>
          {editingId ? 'Editar reflexión' : 'Cuaderno personal'}
        </h3>
      </div>

      {/* Aviso explícito de privacidad local y no inclusión de datos reales */}
      <div
        style={{
          display: 'flex',
          gap: '0.6rem',
          alignItems: 'flex-start',
          padding: '0.75rem 0.9rem',
          borderRadius: '11px',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-strong)',
          fontSize: '0.83rem',
          color: 'var(--ink-secondary)',
          marginBottom: '1rem',
        }}
      >
        <ShieldAlert
          size={17}
          style={{ flexShrink: 0, marginTop: '0.1rem', color: 'var(--status-human-fg)' }}
        />
        <div>
          <strong>Guardado local en este navegador:</strong> Tus notas permanecen únicamente en este dispositivo y no se envían a ningún servidor. Evita escribir datos personales, nombres identificables o información clínica de personas reales.
          {storageHealth === 'storage-unavailable' && (
            <span style={{ display: 'block', marginTop: '0.3rem', fontWeight: 600 }}>
              Nota: El almacenamiento permanente del navegador está restringido; tus notas se conservarán mientras mantengas abierta esta pestaña.
            </span>
          )}
        </div>
      </div>

      {activePrompt && (
        <div
          style={{
            padding: '0.75rem 0.95rem',
            borderRadius: '10px',
            background: 'var(--accent-garnet-soft)',
            border: '1px solid var(--accent-garnet-border)',
            marginBottom: '0.9rem',
            fontSize: '0.9rem',
          }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: '0.2rem' }}>
            Pregunta para reflexionar
          </span>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.03rem' }}>
            {activePrompt}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
        <div>
          <label
            htmlFor="notebook-title-input"
            style={{
              display: 'block',
              fontSize: '0.83rem',
              fontWeight: 600,
              marginBottom: '0.28rem',
            }}
          >
            Título breve
          </label>
          <input
            id="notebook-title-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej. Lo que aprendí sobre incertidumbre en consulta"
            style={{
              width: '100%',
              minHeight: '44px',
              padding: '0.55rem 0.8rem',
              borderRadius: '10px',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-canvas)',
            }}
          />
        </div>

        <div>
          <label
            htmlFor="notebook-content-input"
            style={{
              display: 'block',
              fontSize: '0.83rem',
              fontWeight: 600,
              marginBottom: '0.28rem',
            }}
          >
            Tu reflexión
          </label>
          <textarea
            id="notebook-content-input"
            rows={compact ? 3 : 4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escribe aquí tus ideas como estudiante observador (sin datos de personas reales)…"
            style={{
              width: '100%',
              padding: '0.7rem 0.85rem',
              borderRadius: '10px',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-canvas)',
              resize: 'vertical',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.6rem',
          }}
        >
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!content.trim()}
          >
            <Check size={17} />
            {editingId ? 'Guardar cambios' : 'Conservar en mi cuaderno'}
          </button>

          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelEdit}
            >
              <X size={16} />
              Cancelar edición
            </button>
          )}

          {justSavedMsg && (
            <span
              role="status"
              style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--status-confirmed-fg)',
              }}
            >
              {justSavedMsg}
            </span>
          )}
        </div>
      </form>

      {/* Lista de reflexiones guardadas */}
      {state.notebook.length > 0 && (
        <div
          style={{
            marginTop: '1.35rem',
            paddingTop: '1.15rem',
            borderTop: '1px solid var(--border-hairline)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <span className="eyebrow">
            Reflexiones guardadas ({state.notebook.length})
          </span>

          {state.notebook.map((entry) => (
            <article
              key={entry.id}
              style={{
                padding: '0.95rem 1.05rem',
                borderRadius: '12px',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-hairline)',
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
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.98rem' }}>{entry.title}</h4>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    Actualizado:{' '}
                    {new Date(entry.updatedAt).toLocaleDateString('es-EC', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ minHeight: '40px', padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                    onClick={() => startEdit(entry)}
                    aria-label={`Editar reflexión ${entry.title}`}
                  >
                    <Edit3 size={14} />
                    Editar
                  </button>

                  {confirmDeleteId === entry.id ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ minHeight: '40px', padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                      onClick={() => {
                        deleteNotebookEntry(entry.id)
                        setConfirmDeleteId(null)
                        if (editingId === entry.id) cancelEdit()
                      }}
                    >
                      Confirmar borrado
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ minHeight: '40px', padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                      onClick={() => setConfirmDeleteId(entry.id)}
                      aria-label={`Borrar reflexión ${entry.title}`}
                    >
                      <Trash2 size={14} />
                      Borrar
                    </button>
                  )}
                </div>
              </div>

              {entry.promptOrigin && (
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--ink-muted)',
                    fontStyle: 'italic',
                    marginBottom: '0.35rem',
                  }}
                >
                  Sobre: {entry.promptOrigin}
                </p>
              )}

              <p
                style={{
                  fontSize: '0.92rem',
                  whiteSpace: 'pre-wrap',
                  color: 'var(--ink-primary)',
                }}
              >
                {entry.content}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
