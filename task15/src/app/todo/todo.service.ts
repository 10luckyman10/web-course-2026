import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo, createTodo } from './todo.model';

const STORAGE_KEY = 'todos';

/**
 * Сервис хранит список задач и работает с localStorage.
 * В React это был useState + useEffect в родительском компоненте,
 * здесь — отдельный класс, который Angular внедряет в компонент (DI).
 */
@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly todosSubject = new BehaviorSubject<Todo[]>(this.load());

  /** Поток задач: компоненты подписываются на него (через async pipe). */
  readonly todos$ = this.todosSubject.asObservable();

  add(text: string, done: boolean): void {
    this.update([...this.todosSubject.value, createTodo(text, done)]);
  }

  toggle(id: string): void {
    this.update(
      this.todosSubject.value.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  }

  remove(id: string): void {
    this.update(this.todosSubject.value.filter((todo) => todo.id !== id));
  }

  private update(todos: Todo[]): void {
    this.todosSubject.next(todos);
    this.save(todos);
  }

  private load(): Todo[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Todo[]) : [];
    } catch {
      return [];
    }
  }

  private save(todos: Todo[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }
}
