import { describe, expect, it } from 'vitest'
import { ALL_CASES } from './casesIndex'
import { GLOSSARY_TERMS } from './glossary'
import { MICROSCOPE_SLIDES, TUMOR_ENVIRONMENT_LAYERS } from './labData'
import { LEARNING_ROUTES, LESSONS, LESSONS_BY_ID } from './lessonsData'
import {
  VOCATION_REFLECTION_PROMPTS,
  VOCATION_SCENARIOS,
  VOCATION_SPECIALTIES,
} from './vocationData'

describe('integridad editorial y referencial del contenido', () => {
  it('contiene los tres casos requeridos con arcos completos y actividades interactivas reales', () => {
    const ids = ALL_CASES.map((c) => c.id)
    expect(ids).toEqual(['elena', 'andres', 'rosa'])

    const elena = ALL_CASES.find((c) => c.id === 'elena')!
    const andres = ALL_CASES.find((c) => c.id === 'andres')!
    const rosa = ALL_CASES.find((c) => c.id === 'rosa')!

    expect(elena.chapters).toHaveLength(4)
    expect(andres.chapters.length).toBeGreaterThanOrEqual(2)
    expect(rosa.chapters.length).toBeGreaterThanOrEqual(2)

    const allSteps = (c: typeof elena) => c.chapters.flatMap((ch) => ch.steps)

    // Elena: consulta + patología (microscopio) + comité + seguimiento
    expect(allSteps(elena).some((s) => s.type === 'microscope-mission')).toBe(true)
    expect(allSteps(elena).some((s) => s.type === 'committee')).toBe(true)
    expect(allSteps(elena).some((s) => s.type === 'evidence-sorting')).toBe(true)

    // Andrés: incluye línea de tiempo interactiva
    expect(allSteps(andres).some((s) => s.type === 'timeline')).toBe(true)

    // Rosa: incluye objetivos del cuidado y diálogo de seguimiento
    expect(allSteps(rosa).some((s) => s.type === 'care-goals')).toBe(true)
    expect(allSteps(rosa).filter((s) => s.type === 'dialogue').length).toBeGreaterThanOrEqual(1)

    // Cada capítulo termina con un paso de cierre (closing) y tiene duración estimada > 0
    for (const c of ALL_CASES) {
      for (const ch of c.chapters) {
        expect(ch.estimatedMinutes).toBeGreaterThan(0)
        expect(ch.steps[ch.steps.length - 1]?.type).toBe('closing')
      }
    }
  })

  it('todas las referencias internas de casos (hallazgos, láminas, lecciones, glosario) resuelven sin roturas', () => {
    for (const clinicalCase of ALL_CASES) {
      const findingIds = new Set(clinicalCase.findings.map((f) => f.id))

      for (const finding of clinicalCase.findings) {
        expect(finding.narrativeDate.trim().length).toBeGreaterThan(2)
        expect(finding.fictionalAuthor.name.trim().length).toBeGreaterThan(2)
        if (finding.linkedMicroscopeSlideId) {
          expect(MICROSCOPE_SLIDES[finding.linkedMicroscopeSlideId]).toBeDefined()
        }
        for (const tid of finding.termIds) {
          expect(GLOSSARY_TERMS[tid]).toBeDefined()
        }
        // Comprueba referencias [[termino|etiqueta]] en los bloques del expediente
        for (const blk of finding.blocks) {
          const matches = blk.content.matchAll(/\[\[([^|\]]+)(?:\|[^\]]+)?\]\]/g)
          for (const m of matches) {
            expect(GLOSSARY_TERMS[m[1]]).toBeDefined()
          }
        }
      }

      for (const chapter of clinicalCase.chapters) {
        for (const fid of chapter.initialFindingIds) {
          expect(findingIds.has(fid)).toBe(true)
        }

        for (const step of chapter.steps) {
          if ('unlockFindingIds' in step && step.unlockFindingIds) {
            for (const fid of step.unlockFindingIds) {
              expect(findingIds.has(fid)).toBe(true)
            }
          }
          if (step.type === 'narrative' && step.highlightFindingId) {
            expect(findingIds.has(step.highlightFindingId)).toBe(true)
          }
          if (step.type === 'microscope-mission') {
            expect(MICROSCOPE_SLIDES[step.slideId]).toBeDefined()
          }
          if (step.type === 'committee') {
            for (const availFid of step.availableFindingIds) {
              expect(findingIds.has(availFid)).toBe(true)
            }
            for (const stmt of step.statements) {
              expect(findingIds.has(stmt.correctFindingId)).toBe(true)
              expect(step.availableFindingIds).toContain(stmt.correctFindingId)
            }
          }
          if (step.type === 'closing') {
            for (const lid of step.relatedLessonIds) {
              expect(LESSONS_BY_ID[lid]).toBeDefined()
            }
          }
        }
      }
    }
  })

  it('todas las rutas y lecciones de Aprende tienen fuentes verificadas con URL HTTPS y fecha, capa inicial, profundización y enlaces cruzados válidos', () => {
    expect(LEARNING_ROUTES).toHaveLength(5)
    for (const route of LEARNING_ROUTES) {
      const routeLessons = LESSONS.filter((l) => l.routeId === route.id)
      expect(routeLessons.length).toBeGreaterThanOrEqual(1)
    }

    for (const lesson of LESSONS) {
      expect(lesson.centralIdea.length).toBeGreaterThan(20)
      expect(lesson.initialLayer.length).toBeGreaterThanOrEqual(2)
      expect(lesson.deepLayer.paragraphs.length).toBeGreaterThanOrEqual(1)
      expect(lesson.comprehensionQuestion.options.some((o) => o.isCorrect)).toBe(true)
      expect(lesson.sources.length).toBeGreaterThanOrEqual(1)

      for (const src of lesson.sources) {
        expect(src.title.trim().length).toBeGreaterThan(3)
        expect(src.url).toMatch(/^https:\/\//)
        expect(src.consultedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(src.supportsSummary.trim().length).toBeGreaterThan(15)
      }

      for (const crossId of lesson.crossLinkedLessonIds) {
        expect(LESSONS_BY_ID[crossId]).toBeDefined()
      }
    }
  })

  it('el Laboratorio tiene láminas con procedencia declarada y 5 capas espaciales didácticas', () => {
    expect(Object.keys(MICROSCOPE_SLIDES)).toHaveLength(3)
    for (const slide of Object.values(MICROSCOPE_SLIDES)) {
      expect(slide.provenanceLabel.trim().length).toBeGreaterThan(5)
      expect(slide.provenanceDetail.trim().length).toBeGreaterThan(15)
      expect(slide.annotations.length).toBeGreaterThanOrEqual(3)
    }
    expect(TUMOR_ENVIRONMENT_LAYERS.length).toBeGreaterThanOrEqual(4)
  })

  it('la sección Vocación incluye las 8 disciplinas solicitadas, aclara profesiones fuera de la medicina y ofrece escenarios y preguntas de reflexión', () => {
    expect(VOCATION_SPECIALTIES).toHaveLength(8)
    const ids = new Set(VOCATION_SPECIALTIES.map((s) => s.id))
    for (const expected of [
      'oncologia-medica',
      'radioterapia',
      'cirugia-oncologica',
      'hematologia-oncologica',
      'patologia',
      'enfermeria-oncologica',
      'psicooncologia',
      'cuidados-paliativos',
    ]) {
      expect(ids.has(expected)).toBe(true)
    }

    const nonMedicalPaths = VOCATION_SPECIALTIES.filter(
      (s) => s.pathwayCategory !== 'medicina'
    )
    expect(nonMedicalPaths.length).toBeGreaterThanOrEqual(2)
    expect(VOCATION_SCENARIOS.length).toBeGreaterThanOrEqual(3)
    expect(VOCATION_REFLECTION_PROMPTS.length).toBeGreaterThanOrEqual(3)

    // Cada escenario cubre todas las 8 especialidades
    for (const scenario of VOCATION_SCENARIOS) {
      expect(scenario.perspectives).toHaveLength(8)
      for (const p of scenario.perspectives) {
        expect(ids.has(p.specialtyId)).toBe(true)
      }
    }
  })
})
