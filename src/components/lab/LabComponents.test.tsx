import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AppStateProvider } from '../../context/AppStateContext'
import { MICROSCOPE_SLIDES } from '../../data/labData'
import { TumorEnvironmentViewer } from './TumorEnvironmentViewer'
import { VirtualMicroscope } from './VirtualMicroscope'

describe('Laboratorio · Microscopio virtual y respaldo 2D del visor espacial', () => {
  it('permite aumentar, cambiar tinción H&E/IHQ, mover con controles accesibles y seleccionar anotaciones ancladas', async () => {
    const user = userEvent.setup()
    const slide = MICROSCOPE_SLIDES['elena-biopsia-mama']

    render(
      <AppStateProvider>
        <VirtualMicroscope slide={slide} />
      </AppStateProvider>
    )

    expect(screen.getByTestId('virtual-microscope')).toBeInTheDocument()
    expect(screen.getByText(/Ilustración histológica didáctica original/i)).toBeInTheDocument()

    // Aumentar el zoom mediante botón accesible
    const zoomInBtn = screen.getByRole('button', { name: /Acercar/i })
    await user.click(zoomInBtn)

    // Activar vista de inmunohistoquímica (RE/RP/HER2)
    const ihqBtn = screen.getByRole('button', { name: slide.ihqLabel! })
    await user.click(ihqBtn)
    expect(ihqBtn).toHaveAttribute('aria-pressed', 'true')

    // Seleccionar un marcador anclado
    const firstPin = screen.getByTestId(`microscope-pin-${slide.annotations[0].id}`)
    await user.click(firstPin)
    expect(firstPin).toHaveAttribute('aria-pressed', 'true')
  })

  it('activa automáticamente la versión 2D interactiva cuando el dispositivo carece de WebGL', async () => {
    const user = userEvent.setup()
    // En jsdom no hay contexto WebGL, por lo que debe abrir la vista 2D interactiva completa sin errores
    render(
      <AppStateProvider>
        <TumorEnvironmentViewer />
      </AppStateProvider>
    )

    expect(screen.getByTestId('fallback-2d-viewer')).toBeInTheDocument()
    expect(screen.getByText(/lámina espacial 2D interactiva/i)).toBeInTheDocument()

    // Alternar visibilidad de rótulos funciona en modo 2D
    const toggleLabelsBtn = screen.getByRole('button', { name: /Rótulos visibles/i })
    await user.click(toggleLabelsBtn)
    expect(screen.getByRole('button', { name: /Mostrar rótulos/i })).toBeInTheDocument()
  })
})
