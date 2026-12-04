import { useState, useEffect, useMemo, useCallback } from 'react'
import {
  loadTodos,
  saveTodos,
  addTodo,
  toggleTodo,
  removeTodo,
  getVisibleTodos,
  getStats,
  FILTERS,
} from './model.js'

export function useTodoController() {
  const [todos, setTodos] = useState(loadTodos)
  const [filters, setFilters] = useState(Object.keys(FILTERS))
  const [sort, setSort] = useState('newFirst')

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const handleAdd = useCallback((text, done) => {
    setTodos((prev) => addTodo(prev, text, done))
  }, [])

  const handleToggle = useCallback((id) => {
    setTodos((prev) => toggleTodo(prev, id))
  }, [])

  const handleDelete = useCallback((id) => {
    setTodos((prev) => removeTodo(prev, id))
  }, [])

  const handleFilterToggle = useCallback((key) => {
    setFilters((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }, [])

  const visibleTodos = useMemo(() => getVisibleTodos(todos, filters, sort), [todos, filters, sort])
  const stats = useMemo(() => getStats(todos), [todos])

  return {
    visibleTodos,
    stats,
    filters,
    sort,
    handleFilterToggle,
    setSort,
    handleAdd,
    handleToggle,
    handleDelete,
  }
}