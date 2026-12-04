import { describe, it, expect, beforeEach } from 'vitest'
import {
  addTodo,
  toggleTodo,
  removeTodo,
  getVisibleTodos,
  getStats,
  loadTodos,
  saveTodos,
} from '../model.js'

const todos = [
  { id: '1', text: 'Банан', done: false, createdAt: 100 },
  { id: '2', text: 'Арбуз', done: true, createdAt: 200 },
  { id: '3', text: 'Яблоко', done: false, createdAt: 300 },
]
const ids = (list) => list.map((t) => t.id)

describe('getVisibleTodos', () => {
  it('обычный случай: оба фильтра включены, сначала новые', () => {
    expect(ids(getVisibleTodos(todos, ['active', 'done'], 'newFirst'))).toEqual(['3', '2', '1'])
  })

  it('фильтр «Невыполненные» оставляет только невыполненные', () => {
    expect(ids(getVisibleTodos(todos, ['active'], 'oldFirst'))).toEqual(['1', '3'])
  })

  it('фильтр «Выполненные» оставляет только выполненные', () => {
    expect(ids(getVisibleTodos(todos, ['done'], 'newFirst'))).toEqual(['2'])
  })

  it('отсутствие совпадений: без фильтров или без подходящих задач — пустой список', () => {
    expect(getVisibleTodos(todos, [], 'newFirst')).toEqual([])
    const allDone = todos.map((t) => ({ ...t, done: true }))
    expect(getVisibleTodos(allDone, ['active'], 'newFirst')).toEqual([])
  })

  it('сортировка по алфавиту в обе стороны', () => {
    expect(ids(getVisibleTodos(todos, ['active', 'done'], 'az'))).toEqual(['2', '1', '3'])
    expect(ids(getVisibleTodos(todos, ['active', 'done'], 'za'))).toEqual(['3', '1', '2'])
  })

  it('не мутирует исходный массив', () => {
    const copy = todos.map((t) => ({ ...t }))
    getVisibleTodos(todos, ['active', 'done'], 'az')
    expect(todos).toEqual(copy)
  })

  it('некорректные данные: неизвестный ключ сортировки или фильтра вызывает ошибку', () => {
    expect(() => getVisibleTodos(todos, ['active'], 'unknown')).toThrow()
    expect(() => getVisibleTodos(todos, ['unknown'], 'newFirst')).toThrow()
  })
})

describe('getStats', () => {
  it('считает всего, выполненные и невыполненные', () => {
    expect(getStats(todos)).toEqual({ total: 3, done: 1, active: 2 })
  })

  it('пустой список — все нули', () => {
    expect(getStats([])).toEqual({ total: 0, done: 0, active: 0 })
  })
})

describe('addTodo / toggleTodo / removeTodo', () => {
  it('addTodo добавляет задачу в конец и не меняет исходный массив', () => {
    const result = addTodo(todos, 'Новая', true)
    expect(result).toHaveLength(4)
    expect(todos).toHaveLength(3)
    expect(result[3]).toMatchObject({ text: 'Новая', done: true })
    expect(typeof result[3].id).toBe('string')
  })

  it('toggleTodo переключает только нужную задачу', () => {
    const result = toggleTodo(todos, '1')
    expect(result.find((t) => t.id === '1').done).toBe(true)
    expect(result.find((t) => t.id === '2').done).toBe(true)
    expect(result.find((t) => t.id === '3').done).toBe(false)
    expect(todos[0].done).toBe(false)
  })

  it('removeTodo удаляет задачу по id; несуществующий id ничего не меняет', () => {
    expect(ids(removeTodo(todos, '2'))).toEqual(['1', '3'])
    expect(ids(removeTodo(todos, 'нет-такого'))).toEqual(['1', '2', '3'])
  })
})

describe('loadTodos / saveTodos', () => {
  beforeEach(() => localStorage.clear())

  it('сохранённые задачи загружаются обратно', () => {
    saveTodos(todos)
    expect(loadTodos()).toEqual(todos)
  })

  it('пустое хранилище — пустой список', () => {
    expect(loadTodos()).toEqual([])
  })

  it('некорректный JSON в хранилище — пустой список, без ошибки', () => {
    localStorage.setItem('todos', '{сломанный json')
    expect(loadTodos()).toEqual([])
  })
})
