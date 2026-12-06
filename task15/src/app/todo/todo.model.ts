// Модель: типы и чистые функции (аналог model.js из React-версии)

export interface Todo {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}

export interface TodoStats {
  total: number;
  active: number;
  done: number;
}

export type FilterKey = 'active' | 'done';
export type SortKey = 'newFirst' | 'oldFirst' | 'az' | 'za';

export const FILTERS: Record<FilterKey, { label: string; test: (todo: Todo) => boolean }> = {
  active: { label: 'Невыполненные', test: (todo) => !todo.done },
  done: { label: 'Выполненные', test: (todo) => todo.done },
};

export const SORTS: Record<SortKey, { label: string; compare: (a: Todo, b: Todo) => number }> = {
  newFirst: { label: 'Сначала новые', compare: (a, b) => b.createdAt - a.createdAt },
  oldFirst: { label: 'Сначала старые', compare: (a, b) => a.createdAt - b.createdAt },
  az: { label: 'По алфавиту (А→Я)', compare: (a, b) => a.text.localeCompare(b.text) },
  za: { label: 'По алфавиту (Я→А)', compare: (a, b) => b.text.localeCompare(a.text) },
};

export function createTodo(text: string, done: boolean): Todo {
  return { id: crypto.randomUUID(), text, done, createdAt: Date.now() };
}

export function getVisibleTodos(todos: Todo[], filterKeys: FilterKey[], sortKey: SortKey): Todo[] {
  const filtered = todos.filter((todo) => filterKeys.some((key) => FILTERS[key].test(todo)));
  return [...filtered].sort(SORTS[sortKey].compare);
}

export function getStats(todos: Todo[]): TodoStats {
  const done = todos.filter((t) => t.done).length;
  return { total: todos.length, done, active: todos.length - done };
}
