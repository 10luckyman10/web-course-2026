import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoItem from '../TodoItem.jsx'

const todo = { id: 'abc-42', text: 'Сделать лабу', done: false, createdAt: 1 }

function setup(props = {}) {
  const onToggle = vi.fn()
  const onDelete = vi.fn()
  render(
    <ul>
      <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} {...props} />
    </ul>,
  )
  return { onToggle, onDelete }
}

describe('TodoItem', () => {
  it('показывает текст задачи и состояние чекбокса', () => {
    setup()
    expect(screen.getByText('Сделать лабу')).toBeInTheDocument()
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('клик на кнопку удаления вызывает onDelete с правильным id', async () => {
    const { onDelete } = setup()
    await userEvent.click(screen.getByRole('button', { name: '✕' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith('abc-42')
  })

  it('клик на чекбокс вызывает onToggle с правильным id', async () => {
    const { onToggle } = setup()
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith('abc-42')
  })
})
