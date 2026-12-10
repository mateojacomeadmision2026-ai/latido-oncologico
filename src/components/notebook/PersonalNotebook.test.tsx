import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { AppStateProvider } from '../../context/AppStateContext'
import { PersonalNotebook } from './PersonalNotebook'

describe('PersonalNotebook · cuaderno local con privacidad y CRUD completo', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('muestra aviso de guardado local y privacidad, y permite crear, editar y borrar una reflexión', async () => {
    const user = userEvent.setup()

    render(
      <AppStateProvider>
        <PersonalNotebook suggestedPrompt="¿Qué te llamó la atención hoy?" />
      </AppStateProvider>
    )

    // Aviso explícito de privacidad local
    expect(
      screen.getByText(/Guardado local en este navegador/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Evita escribir datos personales, nombres identificables o información clínica de personas reales/i)
    ).toBeInTheDocument()

    // Crear reflexión
    const titleInput = screen.getByLabelText(/Título breve/i)
    const contentInput = screen.getByLabelText(/Tu reflexión/i)
    await user.type(titleInput, 'Mi primera guardia educativa')
    await user.type(contentInput, 'Aprender a escuchar sin interrumpir abre la consulta.')
    await user.click(screen.getByRole('button', { name: /Conservar en mi cuaderno/i }))

    expect(screen.getByText('Mi primera guardia educativa')).toBeInTheDocument()
    expect(
      screen.getByText('Aprender a escuchar sin interrumpir abre la consulta.')
    ).toBeInTheDocument()

    // Editar reflexión
    await user.click(screen.getByRole('button', { name: /Editar reflexión Mi primera guardia educativa/i }))
    const editArea = screen.getByLabelText(/Tu reflexión/i)
    await user.clear(editArea)
    await user.type(editArea, 'Texto actualizado con más calma y claridad.')
    await user.click(screen.getByRole('button', { name: /Guardar cambios/i }))

    expect(
      screen.getByText('Texto actualizado con más calma y claridad.')
    ).toBeInTheDocument()

    // Borrar reflexión (con confirmación en dos pasos)
    await user.click(screen.getByRole('button', { name: /Borrar reflexión Mi primera guardia educativa/i }))
    await user.click(screen.getByRole('button', { name: /Confirmar borrado/i }))

    expect(screen.queryByText('Mi primera guardia educativa')).not.toBeInTheDocument()
  })
})
