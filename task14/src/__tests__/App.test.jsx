import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'

describe('App (интеграция)', () => {
  beforeEach(() => localStorage.clear())

  it('добавленная задача появляется в списке, её можно удалить', async () => {
    render(<App />)
    expect(screen.getByText('Задач нет')).toBeInTheDocument()

    await userEvent.type(screen.getByPlaceholderText('Новая задача...'), 'Купить хлеб')
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }))
    expect(screen.getByText('Купить хлеб')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: '✕' }))
    expect(screen.queryByText('Купить хлеб')).not.toBeInTheDocument()
    expect(screen.getByText('Задач нет')).toBeInTheDocument()
  })
})
