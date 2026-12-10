import { describe, expect, it } from 'vitest'
import {
  STORAGE_KEY,
  createDefaultAppState,
  loadPersistedState,
  parseAndMigrateState,
  savePersistedState,
} from './storage'
import { SAVE_FORMAT_VERSION } from '../types/state'

function createMockStorage(initial: Record<string, string> = {}): Storage {
  const store = new Map<string, string>(Object.entries(initial))
  return {
    get length() {
      return store.size
    },
    clear() {
      store.clear()
    },
    getItem(key: string) {
      return store.has(key) ? (store.get(key) ?? null) : null
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null
    },
    removeItem(key: string) {
      store.delete(key)
    },
    setItem(key: string, value: string) {
      store.set(key, String(value))
    },
  }
}

describe('storage · guardado versionado y recuperación segura', () => {
  it('crea un estado inicial limpio con versión actual y hallazgos iniciales de cada caso', () => {
    const mock = createMockStorage()
    const { state, health } = loadPersistedState(mock)

    expect(health).toBe('ok')
    expect(state.version).toBe(SAVE_FORMAT_VERSION)
    expect(state.preferences.theme).toBe('ivory')
    expect(state.cases.elena.unlockedFindingIds).toContain('elena-nota-ingreso')
    expect(state.cases.andres.unlockedFindingIds).toContain('andres-consulta-inicial')
    expect(state.cases.rosa.unlockedFindingIds).toContain('rosa-historia-integral')
    expect(mock.getItem(STORAGE_KEY)).toBeTruthy()
  })

  it('persiste y vuelve a cargar cambios de progreso, preferencias y cuaderno', () => {
    const mock = createMockStorage()
    const state = createDefaultAppState()
    state.preferences.theme = 'carbon'
    state.preferences.fontScale = 'large'
    state.activeSession = {
      caseId: 'elena',
      chapterId: 'patologia',
      stepIndex: 2,
      updatedAt: '2026-12-10T10:00:00.000Z',
    }
    state.notebook.push({
      id: 'note-1',
      title: 'Escuchar antes de explicar',
      content: 'Primero averiguar qué le importa fuera del hospital.',
      createdAt: '2026-12-10T10:00:00.000Z',
      updatedAt: '2026-12-10T10:00:00.000Z',
    })

    const saveHealth = savePersistedState(state, mock)
    expect(saveHealth).toBe('ok')

    const loaded = loadPersistedState(mock)
    expect(loaded.health).toBe('ok')
    expect(loaded.state.preferences.theme).toBe('carbon')
    expect(loaded.state.preferences.fontScale).toBe('large')
    expect(loaded.state.activeSession?.chapterId).toBe('patologia')
    expect(loaded.state.activeSession?.stepIndex).toBe(2)
    expect(loaded.state.notebook).toHaveLength(1)
    expect(loaded.state.notebook[0].title).toBe('Escuchar antes de explicar')
  })

  it('recupera un estado válido cuando el almacenamiento contiene JSON corrupto', () => {
    const mock = createMockStorage({
      [STORAGE_KEY]: '{esto no es json válido::: [',
    })

    const { state, health } = loadPersistedState(mock)
    expect(health).toBe('recovered-from-corrupt')
    expect(state.version).toBe(SAVE_FORMAT_VERSION)
    // El almacenamiento corrupto debe quedar saneado para la siguiente carga
    const secondLoad = loadPersistedState(mock)
    expect(secondLoad.health).toBe('ok')
  })

  it('sanea entradas parcialmente dañadas de versión válida y conserva lo válido sin fallar', () => {
    const partialPayload = JSON.stringify({
      version: SAVE_FORMAT_VERSION,
      preferences: {
        theme: 'invalid-theme',
        fontScale: 'large',
        reducedMotion: true,
      },
      activeSession: {
        caseId: 'caso-inexistente',
        chapterId: 'x',
        stepIndex: 3,
      },
      notebook: [
        { id: 'ok-1', title: 'Nota válida', content: 'Texto válido' },
        { id: 123, title: null },
      ],
      reviewedLessonIds: ['celula-tejido-invasion', 42],
    })

    const { state, recoveredFromCorrupt } = parseAndMigrateState(partialPayload)
    expect(recoveredFromCorrupt).toBe(false)
    expect(state.version).toBe(SAVE_FORMAT_VERSION)
    expect(state.preferences.theme).toBe('ivory')
    expect(state.preferences.fontScale).toBe('large')
    expect(state.preferences.reducedMotion).toBe(true)
    expect(state.activeSession).toBeNull()
    expect(state.notebook).toHaveLength(1)
    expect(state.reviewedLessonIds).toEqual(['celula-tejido-invasion'])

    // Versión inválida (<1 o ausente) dispara recuperación segura
    const badVersion = parseAndMigrateState(JSON.stringify({ version: 0 }))
    expect(badVersion.recoveredFromCorrupt).toBe(true)
  })

  it('opera en memoria sin romperse cuando el almacenamiento está deshabilitado o lanza excepciones', () => {
    const brokenStorage: Storage = {
      length: 0,
      clear() {
        throw new Error('SecurityError')
      },
      getItem() {
        throw new Error('SecurityError')
      },
      key() {
        return null
      },
      removeItem() {
        throw new Error('SecurityError')
      },
      setItem() {
        throw new Error('QuotaExceededError')
      },
    }

    const loaded = loadPersistedState(brokenStorage)
    expect(loaded.health).toBe('storage-unavailable')
    expect(loaded.state.version).toBe(SAVE_FORMAT_VERSION)

    const saveStatus = savePersistedState(loaded.state, brokenStorage)
    expect(saveStatus).toBe('storage-unavailable')

    const nullLoad = loadPersistedState(null)
    expect(nullLoad.health).toBe('storage-unavailable')
  })
})
