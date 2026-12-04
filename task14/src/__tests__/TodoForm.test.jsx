import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoForm from '../TodoForm.jsx'

describe('TodoForm', () => {
  it('рендерится и содержит поле ввода и кнопку', () => {
    render(<TodoForm onAdd={vi.fn()} />)
    expect(screen.getByPlaceholderText('Новая задача...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument()
  })

  it('при вводе текста и клике на «Добавить» вызывает onAdd с текстом и done=false', async () => {
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} />)

    const input = screen.getByPlaceholderText('Новая задача...')
    await userEvent.type(input, '  Купить хлеб  ')
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(onAdd).toHaveBeenCalledWith('Купить хлеб', false)
    expect(input).toHaveValue('')
  })

  it('если выбрать «Выполненная», onAdd вызывается с done=true', async () => {
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} />)

    await userEvent.type(screen.getByPlaceholderText('Новая задача...'), 'Сдать лабу')
    await userEvent.selectOptions(screen.getByRole('combobox'), 'done')
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(onAdd).toHaveBeenCalledWith('Сдать лабу', true)
  })

  it('пустой ввод или одни пробелы — onAdd не вызывается', async () => {
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} />)

    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }))
    await userEvent.type(screen.getByPlaceholderText('Новая задача...'), '   ')
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(onAdd).not.toHaveBeenCalled()
  })
})
