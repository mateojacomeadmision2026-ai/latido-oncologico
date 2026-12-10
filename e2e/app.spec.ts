import { expect, test, type Page } from '@playwright/test'

const BASE = '/latido-oncologico'

async function attachErrorGuard(page: Page) {
  const pageErrors: string[] = []
  page.on('pageerror', (err) => pageErrors.push(err.message))
  return pageErrors
}

test.describe('Latido Oncológico · Flujos completos y verificación de entrega', () => {
  test('1. Arco completo de Elena (4 encuentros), entrada en <=2 toques, reintento de diálogo, reanudación tras recarga y expediente en dos paneles en iPad', async ({
    page,
  }) => {
    const errors = await attachErrorGuard(page)
    await page.setViewportSize({ width: 1180, height: 820 })
    await page.goto(`${BASE}/`)

    // Verifica que todas las ilustraciones carguen correctamente
    await page.waitForLoadState('networkidle')
    const brokenImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0
      ).length
    )
    expect(brokenImgs).toBe(0)

    // Entrada directa a consulta de Elena desde Inicio (1 toque)
    await page.locator('#cta-start-elena').click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena\/consulta/)

    // En iPad horizontal (>=960px), el expediente está visible junto a la conversación
    await expect(page.locator('.dossier-desktop-panel')).toBeVisible()
    await expect(page.locator('.mobile-dossier-bar')).toBeHidden()

    // Abrir un término consultable en el expediente para verificar interacción real
    const termBtn = page.locator('.dossier-desktop-panel .term-inline-btn').first()
    await expect(termBtn).toBeVisible()
    await termBtn.click()
    await expect(page.locator('.dossier-desktop-panel [role="region"], .dossier-desktop-panel [role="dialog"], .dossier-desktop-panel [role="note"]').first()).toBeVisible()

    // --- CAPÍTULO 1: CONSULTA ---
    await page.getByRole('button', { name: /Continuar escena/i }).click()

    // Diálogo: primero elegir una frase bienintencionada pero minimizadora -> ver consecuencia -> volver y probar otro enfoque
    await page.getByTestId('dialogue-choice-elena-c1-choice-minimizadora').click()
    await expect(page.getByText(/cierra/i).first()).toBeVisible()
    await page.getByRole('button', { name: /Volver y probar otro enfoque/i }).click()
    await page.getByTestId('dialogue-choice-elena-c1-choice-empatica').click()
    await page.getByRole('button', { name: /Continuar con este aprendizaje/i }).click()

    // Actividad de clasificación de evidencia (distinguir lo que se sabe vs preguntas pendientes)
    const sortingCards = page.locator('#sort-title-elena-c1-s3').locator('..').locator('..')
    // Seleccionar primera opción de cada ítem usando los botones de bucket
    const itemsCount = await page.locator('button[aria-pressed]').count()
    expect(itemsCount).toBeGreaterThanOrEqual(4)
    // Elegir un bucket en cada tarjeta de afirmación
    const itemBoxes = sortingCards.locator('div[style*="border-radius: 12px"]')
    const boxCount = await itemBoxes.count()
    for (let i = 0; i < boxCount; i++) {
      await itemBoxes.nth(i).locator('button').first().click()
    }
    await page.getByRole('button', { name: /Comprobar respuestas/i }).click()
    await expect(page.getByRole('button', { name: /Repetir clasificación/i })).toBeVisible()
    await page.getByRole('button', { name: /Continuar/i }).click()

    // Cierre capítulo 1 -> pasar a capítulo 2 (Patología)
    await expect(page.locator('#close-title-elena-c1-close')).toBeVisible()
    await page.getByRole('button', { name: /Ir al siguiente encuentro/i }).click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena\/patologia/)

    // --- CAPÍTULO 2: PATOLOGÍA + REANUDACIÓN TRAS RECARGA ---
    await page.getByRole('button', { name: /Continuar escena/i }).click()
    await expect(page.getByTestId('virtual-microscope')).toBeVisible()

    // Recargar a mitad del capítulo y verificar que se retoma exactamente en el paso del microscopio
    await page.reload()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena\/patologia/)
    await expect(page.getByTestId('virtual-microscope')).toBeVisible()

    // Interactuar con el microscopio: zoom, IHQ y anotaciones ancladas
    const pinLocator = page.locator('[data-testid^="microscope-pin-"]').first()
    await expect(pinLocator).toBeVisible()
    await page.getByRole('button', { name: /Acercar/i }).click()
    await pinLocator.click()
    await expect(pinLocator).toHaveAttribute('aria-pressed', 'true')

    // Responder la pregunta de síntesis de patología
    const missionContainer = page.locator('#mic-title-elena-c2-s2').locator('..')
    const answerBtn = missionContainer.locator('button[aria-pressed]').last()
    await answerBtn.click()
    await page.getByRole('button', { name: /Continuar al cierre de Patología/i }).click()

    await expect(page.locator('#close-title-elena-c2-close')).toBeVisible()
    await page.getByRole('button', { name: /Ir al siguiente encuentro/i }).click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena\/comite/)

    // --- CAPÍTULO 3: COMITÉ DE TUMORES ---
    await page.getByRole('button', { name: /Continuar escena/i }).click()
    await expect(page.locator('#com-title-elena-c3-s2')).toBeVisible()

    const findingSelects = page.locator('select[id^="finding-select-"]')
    const stmtCount = await findingSelects.count()
    expect(stmtCount).toBeGreaterThanOrEqual(3)

    for (let i = 0; i < stmtCount; i++) {
      const sel = findingSelects.nth(i)
      const card = sel.locator('xpath=ancestor::article[1]')
      // Clasificar (ej. "Sabemos")
      await card.getByRole('button', { name: /^Sabemos$/i }).click()
      // Seleccionar un hallazgo justificante (segunda opción del <select>, la primera es placeholder)
      const optValue = await sel.locator('option').nth(1).getAttribute('value')
      if (optValue) {
        await sel.selectOption(optValue)
      }
      await card.getByRole('button', { name: /Verificar relación evidencia-conclusión/i }).click()
      await expect(card.locator('[role="status"]')).toBeVisible()
    }

    await page.getByRole('button', { name: /Cerrar sesión del comité/i }).click()
    await expect(page.locator('#close-title-elena-c3-close')).toBeVisible()
    await page.getByRole('button', { name: /Ir al siguiente encuentro/i }).click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena\/seguimiento/)

    // --- CAPÍTULO 4: SEGUIMIENTO ---
    // Recupera el detalle de la primera visita (sus estudiantes de tercero / taller de lectura / Camila)
    await expect(page.getByText(/estudiantes de tercero|ensayos|aula|Camila/i).first()).toBeVisible()
    await page.getByRole('button', { name: /Continuar escena/i }).click()
    await page.getByTestId('dialogue-choice-elena-c4-choice-proposito').click()
    await page.getByRole('button', { name: /Continuar con este aprendizaje/i }).click()

    await expect(page.locator('#close-title-elena-c4-close')).toBeVisible()
    await page.getByRole('button', { name: /Completar caso y volver a Historias/i }).click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena$/)
    await expect(page.locator('.badge-confirmed', { hasText: 'Completado' })).toHaveCount(4)
    expect(errors).toEqual([])
  })

  test('2. Arcos completos de Andrés (línea de tiempo repetible) y Rosa (objetivos del cuidado y seguimiento)', async ({
    page,
  }) => {
    const errors = await attachErrorGuard(page)
    await page.setViewportSize({ width: 1180, height: 820 })

    // --- ANDRÉS ---
    await page.goto(`${BASE}/historias/andres/sospecha-y-espera`)
    await page.getByRole('button', { name: /Continuar escena/i }).click()
    await page.getByTestId('dialogue-choice-andres-c1-ch-1').click()
    await page.getByRole('button', { name: /Continuar con este aprendizaje/i }).click()

    // Actividad de línea de tiempo
    await expect(page.locator('#tl-title-andres-c1-s3')).toBeVisible()
    const tlStep = page.locator('#tl-title-andres-c1-s3').locator('xpath=ancestor::section[1]')
    const tlCards = tlStep.locator('article')
    const tlCount = await tlCards.count()
    expect(tlCount).toBeGreaterThanOrEqual(3)
    for (let i = 0; i < tlCount; i++) {
      await tlCards.nth(i).locator('button').first().click()
      await expect(tlCards.nth(i).locator('[role="status"]')).toBeVisible()
    }
    // Probar que la actividad es repetible
    await page.getByRole('button', { name: /Repetir línea de tiempo/i }).click()
    for (let i = 0; i < tlCount; i++) {
      await tlCards.nth(i).locator('button').first().click()
    }
    await page.getByRole('button', { name: /Continuar al cierre/i }).click()
    await page.getByRole('button', { name: /Ir al siguiente encuentro/i }).click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/andres\/confirmacion-y-mapa/)

    await page.getByRole('button', { name: /Continuar escena/i }).click()
    await page.getByTestId('dialogue-choice-andres-c2-ch-1').click()
    await page.getByRole('button', { name: /Continuar con este aprendizaje/i }).click()
    await page.getByRole('button', { name: /Completar caso y volver a Historias/i }).click()
    await expect(page.locator('.badge-confirmed', { hasText: 'Completado' })).toHaveCount(2)

    // --- ROSA ---
    await page.goto(`${BASE}/historias/rosa/escuchar-prioridades`)
    await page.getByRole('button', { name: /Continuar escena/i }).click()

    // Actividad de objetivos del cuidado
    await expect(page.locator('#cg-title-rosa-c1-s2')).toBeVisible()
    const cgStep = page.locator('#cg-title-rosa-c1-s2').locator('xpath=ancestor::section[1]')
    const cgCards = cgStep.locator('article')
    const cgCount = await cgCards.count()
    expect(cgCount).toBeGreaterThanOrEqual(3)
    for (let i = 0; i < cgCount; i++) {
      await cgCards.nth(i).locator('button').first().click()
      await expect(cgCards.nth(i).locator('[role="status"]')).toBeVisible()
    }
    await page.getByRole('button', { name: /Continuar al cierre/i }).click()
    await page.getByRole('button', { name: /Ir al siguiente encuentro/i }).click()
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/rosa\/seguimiento-compartido/)

    // Conversación de seguimiento con alternativas de respuesta y retroalimentación
    await page.getByRole('button', { name: /Continuar escena/i }).click()
    await page.getByTestId('dialogue-choice-rosa-c2-ch-3').click()
    await page.getByRole('button', { name: /Volver y probar otro enfoque/i }).click()
    await page.getByTestId('dialogue-choice-rosa-c2-ch-1').click()
    await page.getByRole('button', { name: /Continuar con este aprendizaje/i }).click()
    await page.getByRole('button', { name: /Completar caso y volver a Historias/i }).click()
    await expect(page.locator('.badge-confirmed', { hasText: 'Completado' })).toHaveCount(2)

    expect(errors).toEqual([])
  })

  test('3. Laboratorio: Microscopio (controles, anclaje de pines, teclado) y Visor 3D con respaldo 2D funcional cuando falla WebGL', async ({
    page,
  }) => {
    const errors = await attachErrorGuard(page)
    await page.setViewportSize({ width: 1180, height: 820 })
    await page.goto(`${BASE}/laboratorio/microscopio`)

    const scope = page.getByTestId('virtual-microscope')
    await expect(scope).toBeVisible()

    // Comprobar que un marcador sigue dentro del escenario al hacer zoom y desplazamiento
    const pin = page.locator('[data-testid^="microscope-pin-"]').first()
    const beforeBox = await pin.boundingBox()
    expect(beforeBox).not.toBeNull()

    await page.getByRole('button', { name: /Acercar/i }).click()
    await page.getByRole('button', { name: /Acercar/i }).click()
    await page.waitForTimeout(250)
    const afterBox = await pin.boundingBox()
    expect(afterBox).not.toBeNull()
    // Al acercar desde el centro, un pin descentrado cambia de posición en pantalla siguiendo el tejido
    expect(
      Math.hypot(afterBox!.x - beforeBox!.x, afterBox!.y - beforeBox!.y)
    ).toBeGreaterThan(2)

    // Operación por teclado en el escenario del microscopio
    const stage = page.locator('[role="application"]').first()
    await stage.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('+')
    await page.keyboard.press('0')

    // Forzar ausencia de WebGL para garantizar respaldo 2D completo en el visor espacial
    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (
        type: string,
        ...args: unknown[]
      ) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
          return null
        }
        return orig.apply(this, [type, ...args] as Parameters<typeof orig>)
      } as typeof orig
    })

    await page.goto(`${BASE}/laboratorio/visor-3d`)
    await expect(page.getByTestId('fallback-2d-viewer')).toBeVisible()
    await expect(page.getByText(/2D interactiva/i).first()).toBeVisible()
    // Alternar rótulos en el respaldo 2D
    await page.getByRole('button', { name: /Rótulos visibles/i }).click()
    await expect(page.getByRole('button', { name: /Mostrar rótulos/i })).toBeVisible()

    expect(errors).toEqual([])
  })

  test('4. Aprende (fuentes, profundización, enlaces cruzados) y Vocación (8 disciplinas y cuaderno local CRUD)', async ({
    page,
  }) => {
    const errors = await attachErrorGuard(page)
    await page.setViewportSize({ width: 1180, height: 820 })

    // Aprende
    await page.goto(`${BASE}/aprende`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    // Verificar fuente institucional con enlace externo y fecha de consulta
    const externalSource = page.locator('a[href^="https://"]').first()
    await expect(externalSource).toBeVisible()
    await expect(page.getByText(/Consultado:/i).first()).toBeVisible()

    // Vocación y cuaderno local
    await page.goto(`${BASE}/vocacion`)
    await expect(page.getByText(/Guardado local en este navegador/i)).toBeVisible()

    await page.getByLabel(/Título breve/i).fill('Nota E2E de acompañamiento')
    await page
      .getByLabel(/Tu reflexión/i)
      .fill('Escuchar el ritmo de cada familia evita respuestas apresuradas.')
    await page.getByRole('button', { name: /Conservar en mi cuaderno/i }).click()
    await expect(page.getByText('Nota E2E de acompañamiento')).toBeVisible()

    // Recargar y verificar persistencia local
    await page.reload()
    await expect(page.getByText('Nota E2E de acompañamiento')).toBeVisible()

    // Borrar reflexión
    await page.getByRole('button', { name: /Borrar reflexión Nota E2E de acompañamiento/i }).click()
    await page.getByRole('button', { name: /Confirmar borrado/i }).click()
    await expect(page.getByText('Nota E2E de acompañamiento')).toBeHidden()

    expect(errors).toEqual([])
  })

  test('5. Resiliencia de almacenamiento (corrupto y deshabilitado) y redirección 404 SPA bajo /latido-oncologico/', async ({
    page,
  }) => {
    const errors = await attachErrorGuard(page)

    // 5a. Redirección ?p= simulando 404.html de GitHub Pages
    await page.goto(`${BASE}/?p=%2Fhistorias%2Felena%2Fpatologia`)
    await expect(page).toHaveURL(/\/latido-oncologico\/historias\/elena\/patologia$/)
    await expect(page.getByText(/Patología/i).first()).toBeVisible()

    // 5b. Almacenamiento corrupto -> recuperación automática con aviso visible
    await page.evaluate(() => {
      window.localStorage.setItem('latido_oncologico_v1', '{corrupto:::')
    })
    await page.reload()
    await expect(page.getByTestId('storage-health-banner')).toBeVisible()
    await page.getByTestId('storage-health-banner').getByRole('button', { name: /Entendido/i }).click()
    await expect(page.getByTestId('storage-health-banner')).toBeHidden()

    // 5c. Almacenamiento deshabilitado -> funciona en memoria sin romperse
    const blockedContext = await page.context().browser()!.newContext({
      viewport: { width: 1180, height: 820 },
    })
    const blockedPage = await blockedContext.newPage()
    const blockedErrors = await attachErrorGuard(blockedPage)
    await blockedPage.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('Storage disabled', 'SecurityError')
        },
      })
    })
    await blockedPage.goto(`${BASE}/`)
    await expect(blockedPage.getByTestId('storage-health-banner')).toBeVisible()
    await blockedPage.locator('#cta-start-elena').click()
    await expect(blockedPage).toHaveURL(/\/latido-oncologico\/historias\/elena\/consulta/)
    expect(blockedErrors).toEqual([])
    await blockedContext.close()

    expect(errors).toEqual([])
  })

  test('6. Responsividad iPhone e iPad (vertical y horizontal), tema carbón y recorrido por teclado', async ({
    page,
  }) => {
    const errors = await attachErrorGuard(page)

    // Recorrido por teclado en Inicio + abrir/cerrar Preferencias con Escape
    await page.setViewportSize({ width: 1180, height: 820 })
    await page.goto(`${BASE}/`)
    await page.keyboard.press('Tab')
    await expect(page.locator('.skip-link')).toBeFocused()

    await page.locator('#open-preferences-button').focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog', { name: /Preferencias/i })).toBeVisible()
    // Cambiar a tema Carbón
    await page.getByRole('button', { name: /^Carbón$/i }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'carbon')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: /Preferencias/i })).toBeHidden()
    await expect(page.locator('#open-preferences-button')).toBeFocused()

    // Volver a Marfil para validar viewports
    await page.locator('#quick-theme-toggle').click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ivory')

    // Probar tamaños iPhone vertical, iPhone horizontal, iPad vertical, iPad horizontal sin desbordamiento
    const viewports = [
      { name: 'iphone-portrait', width: 390, height: 844, expectSplitPane: false },
      { name: 'iphone-landscape', width: 844, height: 390, expectSplitPane: false },
      { name: 'ipad-portrait', width: 820, height: 1180, expectSplitPane: false },
      { name: 'ipad-landscape', width: 1180, height: 820, expectSplitPane: true },
    ]

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto(`${BASE}/historias/elena/consulta`)
      await page.waitForTimeout(150)

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      expect(overflow, `Desbordamiento horizontal en ${vp.name}`).toBeLessThanOrEqual(2)

      if (vp.expectSplitPane) {
        await expect(page.locator('.dossier-desktop-panel')).toBeVisible()
        await expect(page.locator('.mobile-dossier-bar')).toBeHidden()
      } else {
        await expect(page.locator('.dossier-desktop-panel')).toBeHidden()
        await expect(page.locator('.mobile-dossier-bar')).toBeVisible()

        // En iPhone vertical, probar abrir y cerrar la vista secundaria del expediente
        if (vp.name === 'iphone-portrait') {
          await page.getByRole('button', { name: /Abrir expediente/i }).click()
          await expect(page.getByRole('dialog', { name: /Expediente clínico/i })).toBeVisible()
          await page.getByRole('button', { name: /Volver al hilo/i }).click()
          await expect(page.getByRole('dialog', { name: /Expediente clínico/i })).toBeHidden()
        }
      }
    }

    expect(errors).toEqual([])
  })
})
