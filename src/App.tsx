import {
  Activity,
  BookOpen,
  Compass,
  FileHeart,
  Home,
  Microscope,
  Moon,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react'
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AppStateProvider } from './context/AppStateContext'
import { useAppState } from './context/useAppState'
import {
  buildPathForRoute,
  parseRouteFromLocation,
  type AppRoute,
  type AppSection,
} from './lib/router'
import { HistoriasPage } from './pages/HistoriasPage'
import { InicioPage } from './pages/InicioPage'

const LaboratorioPage = lazy(() =>
  import('./pages/LaboratorioPage').then((m) => ({ default: m.LaboratorioPage }))
)
const AprendePage = lazy(() =>
  import('./pages/AprendePage').then((m) => ({ default: m.AprendePage }))
)
const VocacionPage = lazy(() =>
  import('./pages/VocacionPage').then((m) => ({ default: m.VocacionPage }))
)

const NAV_ITEMS: { section: AppSection; label: string; icon: typeof Home }[] = [
  { section: 'inicio', label: 'Inicio', icon: Home },
  { section: 'historias', label: 'Historias', icon: FileHeart },
  { section: 'laboratorio', label: 'Laboratorio', icon: Microscope },
  { section: 'aprende', label: 'Aprende', icon: BookOpen },
  { section: 'vocacion', label: 'Vocación', icon: Compass },
]

function getRouteTitle(route: AppRoute): string {
  switch (route.section) {
    case 'inicio':
      return 'Latido Oncológico · Aprender a mirar y acompañar en oncología'
    case 'historias':
      return 'Historias clínicas educativas · Latido Oncológico'
    case 'laboratorio':
      return route.tool === 'visor-3d'
        ? 'Visor 3D del entorno tumoral · Latido Oncológico'
        : 'Microscopio virtual · Latido Oncológico'
    case 'aprende':
      return 'Aprende · Fundamentos y fuentes verificadas · Latido Oncológico'
    case 'vocacion':
      return 'Vocación y cuaderno personal · Latido Oncológico'
  }
}

function AppShell() {
  const {
    state,
    storageHealth,
    storageNoticeDismissed,
    dismissStorageNotice,
    updatePreferences,
    resetAllProgress,
  } = useAppState()

  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromLocation(window.location.pathname, window.location.hash)
  )
  const [prefsOpen, setPrefsOpen] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const prefsTriggerRef = useRef<HTMLButtonElement | null>(null)
  const prefsCloseBtnRef = useRef<HTMLButtonElement | null>(null)

  const closePrefs = useCallback(() => {
    setPrefsOpen(false)
    setConfirmReset(false)
    window.requestAnimationFrame(() => prefsTriggerRef.current?.focus())
  }, [])

  useEffect(() => {
    const onPopState = () => {
      setRoute(
        parseRouteFromLocation(window.location.pathname, window.location.hash)
      )
    }
    window.addEventListener('popstate', onPopState)
    window.addEventListener('hashchange', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('hashchange', onPopState)
    }
  }, [])

  useEffect(() => {
    document.title = getRouteTitle(route)
  }, [route])

  useEffect(() => {
    if (!prefsOpen) return
    prefsCloseBtnRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePrefs()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prefsOpen, closePrefs])

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = buildPathForRoute(nextRoute)
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath)
    }
    setRoute(nextRoute)
    window.scrollTo({ top: 0 })
  }, [])

  const navigateToSection = (section: AppSection) => {
    switch (section) {
      case 'inicio':
        navigate({ section: 'inicio' })
        break
      case 'historias':
        navigate({ section: 'historias' })
        break
      case 'laboratorio':
        navigate({ section: 'laboratorio', tool: 'microscopio' })
        break
      case 'aprende':
        navigate({ section: 'aprende' })
        break
      case 'vocacion':
        navigate({ section: 'vocacion' })
        break
    }
  }

  const isDarkActive =
    state.preferences.theme === 'carbon' ||
    (state.preferences.theme === 'system' &&
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <div className="app-shell">
      <a href="#contenido-principal" className="skip-link">
        Saltar al contenido principal
      </a>

      <header className="top-header">
        <div className="top-header-inner">
          <button
            type="button"
            id="brand-home-button"
            className="brand-lockup"
            onClick={() => navigate({ section: 'inicio' })}
            aria-label="Ir al inicio de Latido Oncológico"
          >
            <span className="brand-mark" aria-hidden="true">
              <Activity size={19} />
            </span>
            <span>
              <span className="brand-title">Latido Oncológico</span>
              <span className="brand-subtitle">Observación clínica educativa</span>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Secciones principales">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const current = route.section === item.section
              return (
                <button
                  key={item.section}
                  type="button"
                  id={`nav-desktop-${item.section}`}
                  className="nav-tab"
                  aria-current={current ? 'page' : undefined}
                  onClick={() => navigateToSection(item.section)}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              id="quick-theme-toggle"
              className="btn btn-ghost"
              style={{ padding: '0.5rem' }}
              onClick={() =>
                updatePreferences({
                  theme: isDarkActive ? 'ivory' : 'carbon',
                })
              }
              aria-label={
                isDarkActive
                  ? 'Cambiar a tema claro marfil'
                  : 'Cambiar a tema oscuro carbón'
              }
              title={isDarkActive ? 'Tema marfil' : 'Tema carbón'}
            >
              {isDarkActive ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              ref={prefsTriggerRef}
              type="button"
              id="open-preferences-button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.75rem', fontSize: '0.84rem' }}
              onClick={() => setPrefsOpen(true)}
              aria-label="Preferencias de lectura y accesibilidad"
            >
              <SlidersHorizontal size={16} />
              <span>Lectura</span>
            </button>
          </div>
        </div>
      </header>

      {/* Aviso recuperable si el almacenamiento estaba dañado o deshabilitado */}
      {(storageHealth === 'recovered-from-corrupt' ||
        storageHealth === 'storage-unavailable') &&
        !storageNoticeDismissed && (
        <div
          role="status"
          data-testid="storage-health-banner"
          style={{
            maxWidth: '1340px',
            margin: '0.9rem auto 0',
            padding: '0 1.15rem',
            width: '100%',
          }}
        >
          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '11px',
              background: 'var(--status-pending-bg)',
              color: 'var(--status-pending-fg)',
              border: '1px solid var(--status-pending-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.86rem',
            }}
          >
            <span>
              {storageHealth === 'storage-unavailable'
                ? 'El almacenamiento local del navegador está deshabilitado. Puedes explorar todos los casos y herramientas con normalidad en esta sesión, aunque el progreso no se conservará al cerrar la pestaña.'
                : 'Encontramos un formato previo dañado en el almacenamiento del navegador y restauramos un estado limpio para que puedas usar la aplicación con normalidad.'}
            </span>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ minHeight: '44px', padding: '0.35rem 0.8rem', fontSize: '0.82rem' }}
              onClick={dismissStorageNotice}
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      <main id="contenido-principal" className="main-container" tabIndex={-1}>
        <Suspense
          fallback={
            <div
              className="editorial-surface"
              style={{ padding: '1.5rem', color: 'var(--ink-secondary)' }}
            >
              Cargando sección…
            </div>
          }
        >
          {route.section === 'inicio' && <InicioPage onNavigate={navigate} />}
          {route.section === 'historias' && (
            <HistoriasPage
              caseId={route.caseId}
              chapterId={route.chapterId}
              onNavigate={navigate}
            />
          )}
          {route.section === 'laboratorio' && (
            <LaboratorioPage
              tool={route.tool}
              slideId={route.slideId}
              onNavigate={navigate}
            />
          )}
          {route.section === 'aprende' && (
            <AprendePage
              routeId={route.routeId}
              lessonId={route.lessonId}
              onNavigate={navigate}
            />
          )}
          {route.section === 'vocacion' && (
            <VocacionPage scenarioId={route.scenarioId} onNavigate={navigate} />
          )}
        </Suspense>
      </main>

      <footer className="editorial-footer">
        <div className="editorial-footer-inner">
          <p style={{ maxWidth: '78ch' }}>
            <strong>Nota educativa:</strong> Latido Oncológico es una experiencia formativa con personajes, servicios y expedientes íntegramente ficticios. No ofrece orientación diagnóstica personal, prescripción, dosis ni estimaciones individuales, ni permite cargar documentos médicos reales.
          </p>
          <span>Edición en español · Fuentes institucionales NCI · OMS · IARC/OPS</span>
        </div>
      </footer>

      {/* Barra inferior de navegación para iPhone / iPad en vertical */}
      <nav className="bottom-tab-bar" aria-label="Navegación inferior">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const current = route.section === item.section
          return (
            <button
              key={item.section}
              type="button"
              id={`nav-mobile-${item.section}`}
              className="bottom-tab-btn"
              aria-current={current ? 'page' : undefined}
              onClick={() => navigateToSection(item.section)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Panel de preferencias de lectura, contraste, movimiento reducido y almacenamiento */}
      {prefsOpen && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Preferencias de lectura y accesibilidad"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closePrefs()
            }
          }}
        >
          <div className="sheet-panel">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <h2 style={{ fontSize: '1.3rem' }}>Lectura y accesibilidad</h2>
              <button
                ref={prefsCloseBtnRef}
                type="button"
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.75rem' }}
                onClick={closePrefs}
              >
                <X size={16} />
                Cerrar
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <span className="eyebrow" style={{ display: 'block', marginBottom: '0.45rem' }}>
                  Tema visual
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.45rem' }}>
                  {(
                    [
                      ['ivory', 'Marfil'],
                      ['carbon', 'Carbón'],
                      ['system', 'Automático'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      className={
                        state.preferences.theme === val
                          ? 'btn btn-primary'
                          : 'btn btn-secondary'
                      }
                      aria-pressed={state.preferences.theme === val}
                      onClick={() => updatePreferences({ theme: val })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="eyebrow" style={{ display: 'block', marginBottom: '0.45rem' }}>
                  Tamaño tipográfico
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className={
                      state.preferences.fontScale === 'normal'
                        ? 'btn btn-primary'
                        : 'btn btn-secondary'
                    }
                    aria-pressed={state.preferences.fontScale === 'normal'}
                    onClick={() => updatePreferences({ fontScale: 'normal' })}
                  >
                    Estándar
                  </button>
                  <button
                    type="button"
                    className={
                      state.preferences.fontScale === 'large'
                        ? 'btn btn-primary'
                        : 'btn btn-secondary'
                    }
                    aria-pressed={state.preferences.fontScale === 'large'}
                    onClick={() => updatePreferences({ fontScale: 'large' })}
                  >
                    Lectura amplia
                  </button>
                </div>
              </div>

              <div>
                <span className="eyebrow" style={{ display: 'block', marginBottom: '0.45rem' }}>
                  Movimiento y transiciones
                </span>
                <button
                  type="button"
                  className={
                    state.preferences.reducedMotion
                      ? 'btn btn-primary'
                      : 'btn btn-secondary'
                  }
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  aria-pressed={state.preferences.reducedMotion}
                  onClick={() =>
                    updatePreferences({
                      reducedMotion: !state.preferences.reducedMotion,
                    })
                  }
                >
                  <span>Reducir movimiento en interfaz y visor</span>
                  <strong>{state.preferences.reducedMotion ? 'Activado' : 'Estándar'}</strong>
                </button>
              </div>

              <div
                style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-hairline)',
                  fontSize: '0.84rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <span className="eyebrow" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Datos guardados en este dispositivo
                </span>
                <p style={{ marginBottom: '0.75rem' }}>
                  Estado de almacenamiento:{' '}
                  <strong>
                    {storageHealth === 'storage-unavailable'
                      ? 'Solo memoria de sesión (almacenamiento del navegador deshabilitado)'
                      : 'Guardado local activo (versión v1)'}
                  </strong>
                </p>

                {!confirmReset ? (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setConfirmReset(true)}
                  >
                    Reiniciar progreso y cuaderno local
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        resetAllProgress()
                        setConfirmReset(false)
                        setPrefsOpen(false)
                        navigate({ section: 'inicio' })
                      }}
                    >
                      Confirmar reinicio completo
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setConfirmReset(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  )
}
