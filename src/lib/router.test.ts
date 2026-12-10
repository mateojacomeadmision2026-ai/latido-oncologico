import { describe, expect, it } from 'vitest'
import {
  buildPathForRoute,
  parseRouteFromLocation,
  stripBasePath,
  type AppRoute,
} from './router'

const GH_BASE = '/latido-oncologico'

describe('router · rutas profundas bajo subruta de GitHub Pages', () => {
  it('retira correctamente el prefijo de subruta', () => {
    expect(stripBasePath('/latido-oncologico/', GH_BASE)).toBe('/')
    expect(stripBasePath('/latido-oncologico/historias/elena/patologia', GH_BASE)).toBe(
      '/historias/elena/patologia'
    )
    expect(stripBasePath('/historias/elena', '')).toBe('/historias/elena')
  })

  it('analiza y reconstruye rutas de las cinco secciones bajo /latido-oncologico', () => {
    const samples: [AppRoute, string][] = [
      [{ section: 'inicio' }, '/latido-oncologico/'],
      [{ section: 'historias' }, '/latido-oncologico/historias'],
      [
        { section: 'historias', caseId: 'elena', chapterId: 'patologia' },
        '/latido-oncologico/historias/elena/patologia',
      ],
      [
        {
          section: 'laboratorio',
          tool: 'microscopio',
          slideId: 'elena-biopsia-mama',
        },
        '/latido-oncologico/laboratorio/microscopio/elena-biopsia-mama',
      ],
      [
        { section: 'laboratorio', tool: 'visor-3d' },
        '/latido-oncologico/laboratorio/visor-3d',
      ],
      [
        {
          section: 'aprende',
          routeId: 'comunicacion',
          lessonId: 'cuidados-paliativos-objetivos',
        },
        '/latido-oncologico/aprende/comunicacion/cuidados-paliativos-objetivos',
      ],
      [
        { section: 'vocacion', scenarioId: 'escenario-rosa' },
        '/latido-oncologico/vocacion/escenario-rosa',
      ],
    ]

    for (const [route, expectedPath] of samples) {
      const built = buildPathForRoute(route, GH_BASE)
      expect(built).toBe(expectedPath)
      expect(parseRouteFromLocation(built, '', GH_BASE)).toEqual(route)
    }
  })

  it('soporta respaldo por hash (#/...) y cae limpiamente en inicio ante rutas desconocidas', () => {
    expect(
      parseRouteFromLocation('/latido-oncologico/', '#/historias/andres/sospecha-y-espera', GH_BASE)
    ).toEqual({
      section: 'historias',
      caseId: 'andres',
      chapterId: 'sospecha-y-espera',
    })

    expect(
      parseRouteFromLocation('/latido-oncologico/ruta-que-no-existe', '', GH_BASE)
    ).toEqual({ section: 'inicio' })

    expect(
      parseRouteFromLocation('/latido-oncologico/historias/caso-invalido/cap', '', GH_BASE)
    ).toEqual({
      section: 'historias',
      caseId: undefined,
      chapterId: undefined,
    })
  })
})
