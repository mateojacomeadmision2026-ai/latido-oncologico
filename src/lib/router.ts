import type { CaseId, LearningRouteId, MicroscopeSlideId } from '../types/content'

export type AppSection =
  | 'inicio'
  | 'historias'
  | 'laboratorio'
  | 'aprende'
  | 'vocacion'

export type AppRoute =
  | { section: 'inicio' }
  | { section: 'historias'; caseId?: CaseId; chapterId?: string }
  | {
      section: 'laboratorio'
      tool: 'microscopio' | 'visor-3d'
      slideId?: MicroscopeSlideId
    }
  | { section: 'aprende'; routeId?: LearningRouteId; lessonId?: string }
  | { section: 'vocacion'; scenarioId?: string }

const VALID_CASES = new Set<CaseId>(['elena', 'andres', 'rosa'])
const VALID_SLIDES = new Set<MicroscopeSlideId>([
  'elena-biopsia-mama',
  'andres-ganglio-linfatico',
  'microambiente-interfaz',
])
const VALID_LEARNING_ROUTES = new Set<LearningRouteId>([
  'fundamentos',
  'diagnostico',
  'tratamiento',
  'prevencion',
  'comunicacion',
])

export function getNormalizedBase(): string {
  const base = import.meta.env.BASE_URL || '/'
  if (base === '/') return ''
  return base.endsWith('/') ? base.slice(0, -1) : base
}

export function stripBasePath(pathname: string, basePrefix = getNormalizedBase()): string {
  if (basePrefix && pathname.startsWith(basePrefix)) {
    const rest = pathname.slice(basePrefix.length)
    return rest.startsWith('/') ? rest : `/${rest}`
  }
  return pathname || '/'
}

export function parseRouteFromLocation(
  pathname: string,
  hash = '',
  basePrefix = getNormalizedBase()
): AppRoute {
  // Soporta tanto rutas limpias bajo subruta (/latido-oncologico/historias/elena/elena-1) como enlaces con hash (#/historias/...)
  const effectivePath =
    hash && hash.startsWith('#/')
      ? hash.slice(1)
      : stripBasePath(pathname, basePrefix)

  const segments = effectivePath
    .split('/')
    .map((s) => decodeURIComponent(s.trim()))
    .filter(Boolean)

  if (segments.length === 0 || segments[0] === 'inicio') {
    return { section: 'inicio' }
  }

  if (segments[0] === 'historias') {
    const maybeCase = segments[1] as CaseId | undefined
    const caseId = maybeCase && VALID_CASES.has(maybeCase) ? maybeCase : undefined
    const chapterId = caseId && segments[2] ? segments[2] : undefined
    return { section: 'historias', caseId, chapterId }
  }

  if (segments[0] === 'laboratorio') {
    const tool = segments[1] === 'visor-3d' ? 'visor-3d' : 'microscopio'
    const maybeSlide = segments[2] as MicroscopeSlideId | undefined
    const slideId =
      maybeSlide && VALID_SLIDES.has(maybeSlide) ? maybeSlide : undefined
    return { section: 'laboratorio', tool, slideId }
  }

  if (segments[0] === 'aprende') {
    const seg1 = segments[1]
    if (seg1 && VALID_LEARNING_ROUTES.has(seg1 as LearningRouteId)) {
      return {
        section: 'aprende',
        routeId: seg1 as LearningRouteId,
        lessonId: segments[2] || undefined,
      }
    }
    if (seg1) {
      return { section: 'aprende', lessonId: seg1 }
    }
    return { section: 'aprende' }
  }

  if (segments[0] === 'vocacion') {
    return { section: 'vocacion', scenarioId: segments[1] || undefined }
  }

  return { section: 'inicio' }
}

export function buildPathForRoute(
  route: AppRoute,
  basePrefix = getNormalizedBase()
): string {
  const prefix = basePrefix || ''
  switch (route.section) {
    case 'inicio':
      return `${prefix}/`
    case 'historias':
      if (route.caseId && route.chapterId) {
        return `${prefix}/historias/${route.caseId}/${encodeURIComponent(route.chapterId)}`
      }
      if (route.caseId) {
        return `${prefix}/historias/${route.caseId}`
      }
      return `${prefix}/historias`
    case 'laboratorio':
      if (route.tool === 'visor-3d') {
        return `${prefix}/laboratorio/visor-3d`
      }
      if (route.slideId) {
        return `${prefix}/laboratorio/microscopio/${route.slideId}`
      }
      return `${prefix}/laboratorio/microscopio`
    case 'aprende':
      if (route.routeId && route.lessonId) {
        return `${prefix}/aprende/${route.routeId}/${encodeURIComponent(route.lessonId)}`
      }
      if (route.routeId) {
        return `${prefix}/aprende/${route.routeId}`
      }
      if (route.lessonId) {
        return `${prefix}/aprende/${encodeURIComponent(route.lessonId)}`
      }
      return `${prefix}/aprende`
    case 'vocacion':
      if (route.scenarioId) {
        return `${prefix}/vocacion/${encodeURIComponent(route.scenarioId)}`
      }
      return `${prefix}/vocacion`
  }
}
