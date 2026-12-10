import {
  Box,
  Eye,
  EyeOff,
  Info,
  Layers,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { useAppState } from '../../context/useAppState'
import { TUMOR_ENVIRONMENT_LAYERS } from '../../data/labData'
import type { SpatialLayerId } from '../../types/content'

const LazyTumorEnvironment3DScene = lazy(
  () => import('./TumorEnvironment3DScene')
)

function checkWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

export function TumorEnvironmentViewer() {
  const { state, mark3DLayerExplored } = useAppState()
  const [webglSupported, setWebglSupported] = useState<boolean>(() =>
    checkWebGLAvailable()
  )
  const [viewMode, setViewMode] = useState<'3d' | '2d'>(() =>
    checkWebGLAvailable() ? '3d' : '2d'
  )
  const [fallbackReason, setFallbackReason] = useState<string | null>(() =>
    checkWebGLAvailable()
      ? null
      : 'Este navegador o dispositivo no tiene aceleración WebGL activa: se muestra la lámina espacial 2D interactiva completa.'
  )

  const [visibleLayers, setVisibleLayers] = useState<SpatialLayerId[]>(
    TUMOR_ENVIRONMENT_LAYERS.map((l) => l.id)
  )
  const [selectedLayerId, setSelectedLayerId] =
    useState<SpatialLayerId>('nidos-tumorales')
  const [showLabels, setShowLabels] = useState(true)
  const [yaw, setYaw] = useState(-0.32)
  const [pitch, setPitch] = useState(0.22)
  const [zoom, setZoom] = useState(1.0)

  useEffect(() => {
    mark3DLayerExplored(selectedLayerId)
  }, [selectedLayerId, mark3DLayerExplored])

  const toggleLayerVisibility = (id: SpatialLayerId) => {
    setVisibleLayers((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev
        return prev.filter((x) => x !== id)
      }
      return [...prev, id]
    })
  }

  const handleSelectLayer = (id: SpatialLayerId) => {
    if (!visibleLayers.includes(id)) {
      setVisibleLayers((prev) => [...prev, id])
    }
    setSelectedLayerId(id)
    mark3DLayerExplored(id)
  }

  const activeLayer =
    TUMOR_ENVIRONMENT_LAYERS.find((l) => l.id === selectedLayerId) ??
    TUMOR_ENVIRONMENT_LAYERS[0]

  return (
    <div className="lab-workbench" data-testid="tumor-environment-viewer">
      {/* Izquierda: escena 3D o lámina espacial 2D interactiva de respaldo */}
      <div>
        {fallbackReason && (
          <div
            role="status"
            style={{
              marginBottom: '0.75rem',
              padding: '0.65rem 0.9rem',
              borderRadius: '10px',
              background: 'var(--status-pending-bg)',
              color: 'var(--status-pending-fg)',
              border: '1px solid var(--status-pending-border)',
              fontSize: '0.84rem',
            }}
          >
            {fallbackReason}
          </div>
        )}

        {viewMode === '3d' && webglSupported ? (
          <SceneErrorBoundary
            onError={() => {
              setWebglSupported(false)
              setViewMode('2d')
              setFallbackReason(
                'El modelo 3D no pudo inicializarse en este dispositivo: activamos automáticamente la versión 2D interactiva con todas las capas y descripciones.'
              )
            }}
          >
            <Suspense
              fallback={
                <div
                  style={{
                    aspectRatio: '16 / 11',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-hairline)',
                    background: 'var(--bg-elevated)',
                    display: 'grid',
                    placeItems: 'center',
                    padding: '1.5rem',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  Cargando modelo espacial 3D bajo demanda…
                </div>
              }
            >
              <LazyTumorEnvironment3DScene
                layers={TUMOR_ENVIRONMENT_LAYERS}
                visibleLayerIds={visibleLayers}
                selectedLayerId={selectedLayerId}
                showLabels={showLabels}
                yaw={yaw}
                pitch={pitch}
                zoom={zoom}
                reducedMotion={state.preferences.reducedMotion}
                onOrbitChange={(ny, np) => {
                  setYaw(ny)
                  setPitch(np)
                }}
                onZoomChange={setZoom}
                onSelectLayer={handleSelectLayer}
                onWebGLError={(reason) => {
                  setWebglSupported(false)
                  setViewMode('2d')
                  setFallbackReason(reason)
                }}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          /* Versión 2D interactiva completa por capas (funciona sin WebGL y como vista comparativa) */
          <div
            data-testid="fallback-2d-viewer"
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 11',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-strong)',
              background: '#1B1918',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 900 620"
              width="100%"
              height="100%"
              aria-label="Esquema espacial 2D interactivo por capas del tejido y entorno tumoral"
            >
              <rect width="900" height="620" fill="#201D1B" />

              {visibleLayers.includes('estroma-extracelular') && (
                <g opacity={selectedLayerId === 'estroma-extracelular' ? 1 : 0.72}>
                  <path
                    d="M60 410 Q 280 350, 480 420 T 840 390"
                    stroke="#C29B61"
                    strokeWidth="9"
                    fill="none"
                  />
                  <path
                    d="M80 475 Q 310 420, 540 485 T 850 465"
                    stroke="#C29B61"
                    strokeWidth="7"
                    fill="none"
                  />
                  <path
                    d="M110 130 Q 420 185, 810 120"
                    stroke="#C29B61"
                    strokeWidth="6"
                    fill="none"
                  />
                </g>
              )}

              {visibleLayers.includes('conducto-basal') && (
                <g opacity={selectedLayerId === 'conducto-basal' ? 1 : 0.85}>
                  <ellipse
                    cx="225"
                    cy="245"
                    rx="115"
                    ry="130"
                    fill="rgba(78, 122, 102, 0.25)"
                    stroke="#5E947B"
                    strokeWidth="6"
                  />
                  <ellipse
                    cx="225"
                    cy="245"
                    rx="58"
                    ry="68"
                    fill="#181615"
                    stroke="#8BC2A8"
                    strokeWidth="3"
                  />
                </g>
              )}

              {visibleLayers.includes('nidos-tumorales') && (
                <g opacity={selectedLayerId === 'nidos-tumorales' ? 1 : 0.88}>
                  {[
                    [435, 255, 52],
                    [500, 290, 58],
                    [475, 205, 44],
                    [548, 235, 46],
                    [420, 320, 40],
                  ].map(([cx, cy, r], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="#8E2438"
                      stroke="#E28B9B"
                      strokeWidth="3"
                    />
                  ))}
                </g>
              )}

              {visibleLayers.includes('microvasculatura') && (
                <g
                  fill="none"
                  stroke="#C95643"
                  strokeLinecap="round"
                  opacity={selectedLayerId === 'microvasculatura' ? 1 : 0.85}
                >
                  <path
                    d="M830 130 C 720 155, 650 205, 565 245"
                    strokeWidth="16"
                  />
                  <path
                    d="M685 190 C 660 280, 700 370, 790 455"
                    strokeWidth="12"
                  />
                </g>
              )}

              {visibleLayers.includes('infiltrado-inmune') && (
                <g opacity={selectedLayerId === 'infiltrado-inmune' ? 1 : 0.88}>
                  {[
                    [590, 375],
                    [635, 395],
                    [565, 420],
                    [620, 340],
                    [525, 380],
                  ].map(([cx, cy], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="18"
                      fill="#2E6B7E"
                      stroke="#9AD6E8"
                      strokeWidth="3"
                    />
                  ))}
                </g>
              )}
            </svg>

            {showLabels &&
              TUMOR_ENVIRONMENT_LAYERS.filter((l) =>
                visibleLayers.includes(l.id)
              ).map((layer) => {
                const isSelected = layer.id === selectedLayerId
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => handleSelectLayer(layer.id)}
                    aria-pressed={isSelected}
                    style={{
                      position: 'absolute',
                      left: `${(layer.diagram2DCoords.x / 900) * 100}%`,
                      top: `${(layer.diagram2DCoords.y / 620) * 100}%`,
                      transform: 'translate(-50%, -50%)',
                      minHeight: '42px',
                      padding: '0.3rem 0.7rem',
                      borderRadius: '999px',
                      border: isSelected
                        ? '2px solid #FCFBF7'
                        : '1px solid rgba(252,251,247,0.75)',
                      background: isSelected
                        ? '#7C1D2E'
                        : 'rgba(20, 18, 17, 0.85)',
                      color: '#FCFBF7',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {layer.shortLabel}
                  </button>
                )
              })}
          </div>
        )}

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
            <strong>Modelo espacial didáctico original:</strong> Esquema conceptual 3D/2D creado para Latido Oncológico para ilustrar las relaciones espaciales entre membrana basal, invasión estromal, red vascular e infiltrado inmunitario.
          </div>
        </div>
      </div>

      {/* Derecha: controles de modo, órbita/zoom, rótulos y capas */}
      <div
        className="editorial-surface"
        style={{
          padding: '1.1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.95rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span className="eyebrow">Modo espacial</span>
          <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
            {webglSupported && (
              <button
                type="button"
                className={
                  viewMode === '3d' ? 'btn btn-primary' : 'btn btn-secondary'
                }
                style={{ padding: '0.4rem 0.75rem', fontSize: '0.82rem' }}
                onClick={() => setViewMode('3d')}
                aria-pressed={viewMode === '3d'}
              >
                <Box size={15} />
                Visor 3D
              </button>
            )}
            <button
              type="button"
              className={
                viewMode === '2d' ? 'btn btn-primary' : 'btn btn-secondary'
              }
              style={{ padding: '0.4rem 0.75rem', fontSize: '0.82rem' }}
              onClick={() => setViewMode('2d')}
              aria-pressed={viewMode === '2d'}
            >
              <Layers size={15} />
              Lámina 2D
            </button>
          </div>
        </div>

        {viewMode === '3d' && webglSupported && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.38rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid var(--border-hairline)',
            }}
          >
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.7rem', fontSize: '0.8rem' }}
              onClick={() => setYaw((y) => y - 0.35)}
              aria-label="Girar modelo a la izquierda"
            >
              <RotateCcw size={15} />
              Girar izq.
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.7rem', fontSize: '0.8rem' }}
              onClick={() => setYaw((y) => y + 0.35)}
              aria-label="Girar modelo a la derecha"
            >
              <RotateCw size={15} />
              Girar der.
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem' }}
              onClick={() => setZoom((z) => Math.min(2.1, z + 0.2))}
              aria-label="Acercar modelo 3D"
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem' }}
              onClick={() => setZoom((z) => Math.max(0.7, z - 0.2))}
              aria-label="Alejar modelo 3D"
            >
              <ZoomOut size={16} />
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '0.45rem 0.65rem', fontSize: '0.8rem' }}
              onClick={() => {
                setYaw(-0.32)
                setPitch(0.22)
                setZoom(1)
              }}
            >
              Restablecer
            </button>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span className="eyebrow">Capas del entorno tumoral</span>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem', minHeight: '40px' }}
            onClick={() => setShowLabels((s) => !s)}
            aria-pressed={showLabels}
          >
            {showLabels ? <Eye size={15} /> : <EyeOff size={15} />}
            {showLabels ? 'Rótulos visibles' : 'Mostrar rótulos'}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {TUMOR_ENVIRONMENT_LAYERS.map((layer) => {
            const isVisible = visibleLayers.includes(layer.id)
            const isSelected = selectedLayerId === layer.id
            return (
              <div
                key={layer.id}
                style={{
                  display: 'flex',
                  gap: '0.4rem',
                  alignItems: 'stretch',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleSelectLayer(layer.id)}
                  aria-pressed={isSelected}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    minHeight: '44px',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '9px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.86rem',
                    fontWeight: isSelected ? 700 : 500,
                    border: isSelected
                      ? '1.5px solid var(--accent-garnet)'
                      : '1px solid var(--border-hairline)',
                    background: isSelected
                      ? 'var(--accent-garnet-soft)'
                      : 'var(--bg-canvas)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: layer.colorHex,
                      flexShrink: 0,
                    }}
                  />
                  <span>{layer.label}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => toggleLayerVisibility(layer.id)}
                  aria-pressed={isVisible}
                  aria-label={`${isVisible ? 'Ocultar' : 'Mostrar'} capa ${layer.label}`}
                  style={{ padding: '0.45rem 0.65rem', fontSize: '0.76rem' }}
                >
                  {isVisible ? 'Visible' : 'Oculta'}
                </button>
              </div>
            )
          })}
        </div>

        {/* Explicación espacial y clínica de la capa seleccionada */}
        <div
          role="region"
          aria-live="polite"
          style={{
            padding: '0.9rem 1rem',
            borderRadius: '12px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            fontSize: '0.87rem',
          }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: '0.2rem' }}>
            {activeLayer.spatialQuestion}
          </span>
          <strong
            style={{
              display: 'block',
              color: 'var(--status-human-fg)',
              fontSize: '0.96rem',
              marginBottom: '0.35rem',
            }}
          >
            {activeLayer.label}
          </strong>
          <p style={{ marginBottom: '0.45rem', color: 'var(--ink-primary)' }}>
            {activeLayer.description}
          </p>
          <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
            <strong>Conexión con los casos:</strong> {activeLayer.clinicalRelevance}
          </p>
        </div>
      </div>
    </div>
  )
}
