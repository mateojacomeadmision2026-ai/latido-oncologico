import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Layers,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
} from 'react'
import { useAppState } from '../../context/useAppState'
import type { MicroscopeAnnotation, MicroscopeSlide } from '../../types/content'
import { HistologySlideArtwork } from './HistologySlideArtwork'

interface VirtualMicroscopeProps {
  slide: MicroscopeSlide
  compact?: boolean
}

function clampFocus(focusX: number, focusY: number, zoom: number) {
  const z = Math.min(4, Math.max(1, zoom))
  const halfW = 500 / z
  const halfH = 340 / z
  return {
    zoom: z,
    x: Math.min(1000 - halfW, Math.max(halfW, focusX)),
    y: Math.min(680 - halfH, Math.max(halfH, focusY)),
  }
}

function formatOpticalMagnification(zoom: number): string {
  if (zoom < 1.35) return '4×'
  if (zoom < 2.15) return '10×'
  if (zoom < 3.0) return '20×'
  return '40×'
}

export function VirtualMicroscope({ slide, compact = false }: VirtualMicroscopeProps) {
  const { state, recordMicroscopeAnnotation } = useAppState()
  const [view, setView] = useState({ zoom: 1, x: 500, y: 340 })
  const [stainMode, setStainMode] = useState<'he' | 'ihq'>('he')
  const [showLabels, setShowLabels] = useState(true)
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string | null>(
    slide.annotations[0]?.id ?? null
  )

  const stageRef = useRef<HTMLDivElement | null>(null)
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map())
  const pinchDistRef = useRef<number | null>(null)
  const [isInteracting, setIsInteracting] = useState(false)

  const inspectedIds = useMemo(
    () => state.lab.inspectedAnnotationsBySlide[slide.id] ?? [],
    [state.lab.inspectedAnnotationsBySlide, slide.id]
  )

  const visibleAnnotations = useMemo(
    () =>
      slide.annotations.filter(
        (ann) => ann.visibleInStain === 'all' || ann.visibleInStain === stainMode
      ),
    [slide.annotations, stainMode]
  )

  const activeAnnotation: MicroscopeAnnotation | undefined =
    slide.annotations.find((a) => a.id === selectedAnnotationId) ??
    visibleAnnotations[0]

  const applyZoom = useCallback((nextZoom: number) => {
    setView((prev) => clampFocus(prev.x, prev.y, nextZoom))
  }, [])

  const panBySteps = useCallback((dxTissue: number, dyTissue: number) => {
    setView((prev) =>
      clampFocus(
        prev.x + dxTissue / prev.zoom,
        prev.y + dyTissue / prev.zoom,
        prev.zoom
      )
    )
  }, [])

  const resetView = useCallback(() => {
    setView({ zoom: 1, x: 500, y: 340 })
  }, [])

  const focusOnAnnotation = useCallback(
    (ann: MicroscopeAnnotation) => {
      if (ann.visibleInStain === 'ihq' && stainMode !== 'ihq') {
        setStainMode('ihq')
      } else if (ann.visibleInStain === 'he' && stainMode !== 'he') {
        setStainMode('he')
      }
      setSelectedAnnotationId(ann.id)
      recordMicroscopeAnnotation(slide.id, ann.id)
      setView((prev) =>
        clampFocus(ann.x, ann.y, Math.max(prev.zoom, ann.recommendedZoom))
      )
    },
    [recordMicroscopeAnnotation, slide.id, stainMode]
  )

  // Manejo táctil (1 dedo arrastrar, 2 dedos pellizcar zoom) y ratón
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    setIsInteracting(true)

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values())
      pinchDistRef.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
    }
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return
    const prevPt = pointersRef.current.get(e.pointerId)!
    const nextPt = { x: e.clientX, y: e.clientY }
    pointersRef.current.set(e.pointerId, nextPt)

    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values())
      const nextDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
      if (pinchDistRef.current && pinchDistRef.current > 12) {
        const ratio = nextDist / pinchDistRef.current
        setView((prev) => clampFocus(prev.x, prev.y, prev.zoom * ratio))
      }
      pinchDistRef.current = nextDist
      return
    }

    if (pointersRef.current.size === 1) {
      const dxPx = nextPt.x - prevPt.x
      const dyPx = nextPt.y - prevPt.y
      setView((prev) => {
        const nextX = prev.x - (dxPx / rect.width) * (1000 / prev.zoom)
        const nextY = prev.y - (dyPx / rect.height) * (680 / prev.zoom)
        return clampFocus(nextX, nextY, prev.zoom)
      })
    }
  }

  const handlePointerUpOrCancel = (e: PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId)
    if (pointersRef.current.size < 2) {
      pinchDistRef.current = null
    }
    if (pointersRef.current.size === 0) {
      setIsInteracting(false)
    }
  }

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const factor = e.deltaY < 0 ? 1.16 : 0.86
    setView((prev) => clampFocus(prev.x, prev.y, prev.zoom * factor))
  }

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case '+':
      case '=':
        e.preventDefault()
        applyZoom(view.zoom + 0.4)
        break
      case '-':
      case '_':
        e.preventDefault()
        applyZoom(view.zoom - 0.4)
        break
      case 'ArrowLeft':
        e.preventDefault()
        panBySteps(-95, 0)
        break
      case 'ArrowRight':
        e.preventDefault()
        panBySteps(95, 0)
        break
      case 'ArrowUp':
        e.preventDefault()
        panBySteps(0, -85)
        break
      case 'ArrowDown':
        e.preventDefault()
        panBySteps(0, 85)
        break
      case '0':
        e.preventDefault()
        resetView()
        break
    }
  }

  const txPct = 50 - (view.x / 1000) * 100 * view.zoom
  const tyPct = 50 - (view.y / 680) * 100 * view.zoom
  const reducedMotion = state.preferences.reducedMotion

  return (
    <div className="lab-workbench" data-testid="virtual-microscope">
      {/* Columna izquierda: platina del microscopio + procedencia */}
      <div>
        <div
          ref={stageRef}
          className="microscope-stage"
          tabIndex={0}
          role="application"
          aria-roledescription="Microscopio virtual interactivo"
          aria-label={`${slide.title}. Aumento actual ${formatOpticalMagnification(view.zoom)}. Usa flechas para desplazar y más o menos para cambiar aumento.`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          onWheel={handleWheel}
          onKeyDown={handleStageKeyDown}
          style={{
            aspectRatio: '1000 / 680',
            minHeight: 'unset',
          }}
        >
          {/* Plano transformado unificado: imagen + marcadores anclados con exactitud matemática */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transformOrigin: '0 0',
              transform: `translate3d(${txPct}%, ${tyPct}%, 0) scale(${view.zoom})`,
              transition:
                isInteracting || reducedMotion
                  ? 'none'
                  : 'transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
            }}
          >
            <HistologySlideArtwork slideId={slide.id} stainMode={stainMode} />

            {showLabels &&
              visibleAnnotations.map((ann, idx) => {
                const isSelected = activeAnnotation?.id === ann.id
                const isInspected = inspectedIds.includes(ann.id)
                return (
                  <button
                    key={ann.id}
                    type="button"
                    data-testid={`microscope-pin-${ann.id}`}
                    aria-label={`Anotación ${idx + 1}: ${ann.label}`}
                    aria-pressed={isSelected}
                    onClick={(ev) => {
                      ev.stopPropagation()
                      focusOnAnnotation(ann)
                    }}
                    style={{
                      position: 'absolute',
                      left: `${(ann.x / 1000) * 100}%`,
                      top: `${(ann.y / 680) * 100}%`,
                      transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
                      minWidth: '44px',
                      minHeight: '44px',
                      padding: '0.28rem 0.6rem',
                      borderRadius: '999px',
                      border: isSelected
                        ? '2.5px solid #FCFBF7'
                        : '1.5px solid rgba(252, 251, 247, 0.88)',
                      background: isSelected
                        ? '#7C1D2E'
                        : isInspected
                          ? '#1B523D'
                          : 'rgba(24, 21, 20, 0.85)',
                      color: '#FCFBF7',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 3px 10px rgba(0, 0, 0, 0.38)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      whiteSpace: 'nowrap',
                      zIndex: isSelected ? 12 : 6,
                    }}
                  >
                    <span
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        display: 'inline-grid',
                        placeItems: 'center',
                        fontSize: '0.7rem',
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span>{ann.shortTag}</span>
                  </button>
                )
              })}
          </div>

          {/* Indicador óptico superior en la platina */}
          <div
            style={{
              position: 'absolute',
              top: '0.65rem',
              left: '0.75rem',
              zIndex: 15,
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.3rem 0.65rem',
              borderRadius: '8px',
              background: 'rgba(20, 18, 17, 0.82)',
              color: '#FCFBF7',
              fontSize: '0.76rem',
              fontFamily: 'var(--font-mono)',
              pointerEvents: 'none',
            }}
          >
            <span>Objetivo {formatOpticalMagnification(view.zoom)}</span>
            <span>·</span>
            <span>
              {stainMode === 'ihq' && slide.ihqLabel
                ? slide.ihqLabel
                : slide.stainDefaultLabel}
            </span>
          </div>
        </div>

        {/* Identificación clara de procedencia didáctica */}
        <div
          style={{
            marginTop: '0.65rem',
            padding: '0.65rem 0.85rem',
            borderRadius: '10px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-hairline)',
            fontSize: '0.8rem',
            color: 'var(--ink-secondary)',
            display: 'flex',
            gap: '0.55rem',
            alignItems: 'flex-start',
          }}
        >
          <Info size={16} style={{ flexShrink: 0, marginTop: '0.12rem' }} />
          <div>
            <strong>{slide.provenanceLabel}:</strong> {slide.provenanceDetail}
          </div>
        </div>
      </div>

      {/* Columna derecha: controles concentrados junto a la imagen */}
      <div
        className="editorial-surface"
        style={{
          padding: '1.1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.95rem',
        }}
      >
        {/* Bloque 1: Aumento y objetivos */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.45rem',
            }}
          >
            <span className="eyebrow">Controles ópticos</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              Zoom {view.zoom.toFixed(1)}× ({formatOpticalMagnification(view.zoom)})
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.35rem',
              marginBottom: '0.55rem',
            }}
          >
            {[
              { label: '4×', z: 1 },
              { label: '10×', z: 1.8 },
              { label: '20×', z: 2.5 },
              { label: '40×', z: 3.4 },
            ].map((preset) => {
              const isCurrent =
                formatOpticalMagnification(view.zoom) === preset.label
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={
                    isCurrent ? 'btn btn-primary' : 'btn btn-secondary'
                  }
                  style={{ padding: '0.4rem', minHeight: '44px' }}
                  onClick={() => applyZoom(preset.z)}
                  aria-pressed={isCurrent}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => applyZoom(view.zoom - 0.35)}
              disabled={view.zoom <= 1.01}
              aria-label="Alejar aumento"
              style={{ padding: '0.5rem' }}
            >
              <ZoomOut size={18} />
            </button>
            <input
              type="range"
              min={1}
              max={4}
              step={0.1}
              value={view.zoom}
              aria-label="Nivel continuo de aumento"
              onChange={(e) => applyZoom(Number(e.target.value))}
              style={{ flex: 1, accentColor: 'var(--accent-garnet)', minHeight: '44px' }}
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => applyZoom(view.zoom + 0.35)}
              disabled={view.zoom >= 3.99}
              aria-label="Acercar aumento"
              style={{ padding: '0.5rem' }}
            >
              <ZoomIn size={18} />
            </button>
          </div>
        </div>

        {/* Bloque 2: Desplazamiento accesible + Tinción + Rótulos */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.7rem',
            borderTop: '1px solid var(--border-hairline)',
          }}
        >
          <div
            role="group"
            aria-label="Desplazar lámina"
            style={{ display: 'inline-flex', gap: '0.28rem' }}
          >
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem' }}
              onClick={() => panBySteps(-110, 0)}
              disabled={view.zoom <= 1.01}
              aria-label="Desplazar a la izquierda"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem' }}
              onClick={() => panBySteps(0, -95)}
              disabled={view.zoom <= 1.01}
              aria-label="Desplazar hacia arriba"
            >
              <ArrowUp size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem' }}
              onClick={() => panBySteps(0, 95)}
              disabled={view.zoom <= 1.01}
              aria-label="Desplazar hacia abajo"
            >
              <ArrowDown size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem' }}
              onClick={() => panBySteps(110, 0)}
              disabled={view.zoom <= 1.01}
              aria-label="Desplazar a la derecha"
            >
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.65rem', fontSize: '0.8rem' }}
              onClick={resetView}
              aria-label="Centrar vista panorámica"
            >
              <RotateCcw size={15} />
            </button>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '0.45rem 0.75rem', fontSize: '0.82rem' }}
            onClick={() => setShowLabels((v) => !v)}
            aria-pressed={showLabels}
          >
            {showLabels ? <Eye size={16} /> : <EyeOff size={16} />}
            {showLabels ? 'Rótulos activos' : 'Mostrar rótulos'}
          </button>
        </div>

        {slide.supportsIhqToggle && (
          <div
            style={{
              padding: '0.65rem',
              borderRadius: '11px',
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--ink-muted)',
                marginBottom: '0.4rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Layers size={14} />
              Tinción diagnóstica:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
              <button
                type="button"
                className={stainMode === 'he' ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{ fontSize: '0.82rem', padding: '0.45rem 0.6rem' }}
                onClick={() => setStainMode('he')}
                aria-pressed={stainMode === 'he'}
              >
                {slide.stainDefaultLabel}
              </button>
              <button
                type="button"
                className={stainMode === 'ihq' ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{ fontSize: '0.82rem', padding: '0.45rem 0.6rem' }}
                onClick={() => setStainMode('ihq')}
                aria-pressed={stainMode === 'ihq'}
              >
                {slide.ihqLabel ?? 'Inmunohistoquímica'}
              </button>
            </div>
          </div>
        )}

        {/* Bloque 3: Estructuras anotadas seleccionables */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.45rem',
            }}
          >
            <span className="eyebrow">Anotaciones en el tejido</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              {inspectedIds.length}/{slide.annotations.length} exploradas
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
            {slide.annotations.map((ann, idx) => {
              const isSelected = activeAnnotation?.id === ann.id
              const inspected = inspectedIds.includes(ann.id)
              return (
                <button
                  key={ann.id}
                  type="button"
                  onClick={() => focusOnAnnotation(ann)}
                  aria-pressed={isSelected}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    minHeight: '44px',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '9px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: isSelected ? 700 : 500,
                    border: isSelected
                      ? '1.5px solid var(--accent-garnet)'
                      : '1px solid var(--border-hairline)',
                    background: isSelected
                      ? 'var(--accent-garnet-soft)'
                      : 'var(--bg-canvas)',
                  }}
                >
                  <span>
                    {idx + 1}. {ann.label}
                  </span>
                  {inspected && (
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--status-confirmed-fg)', flexShrink: 0 }}
                      aria-label="Explorada"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Descripción detallada de la estructura seleccionada */}
        {activeAnnotation && (
          <div
            role="region"
            aria-live="polite"
            aria-label="Detalle de estructura seleccionada"
            style={{
              padding: '0.85rem 0.95rem',
              borderRadius: '12px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.87rem',
            }}
          >
            <strong
              style={{
                display: 'block',
                color: 'var(--status-human-fg)',
                marginBottom: '0.3rem',
              }}
            >
              {activeAnnotation.label}
            </strong>
            <p style={{ color: 'var(--ink-primary)', marginBottom: '0.4rem' }}>
              {activeAnnotation.description}
            </p>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.83rem' }}>
              <strong>Qué aporta a la clínica:</strong> {activeAnnotation.whyItMatters}
            </p>
          </div>
        )}

        {!compact && (
          <div
            style={{
              paddingTop: '0.7rem',
              borderTop: '1px solid var(--border-hairline)',
              fontSize: '0.82rem',
              color: 'var(--ink-secondary)',
            }}
          >
            <strong>Guía de observación:</strong> {slide.guidingPrompt}
          </div>
        )}
      </div>
    </div>
  )
}
