import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { TodoService } from './todo.service';
import {
  FILTERS,
  FilterKey,
  SORTS,
  SortKey,
  Todo,
  TodoStats,
  getStats,
  getVisibleTodos,
} from './todo.model';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, AsyncPipe],
  templateUrl: './todo.component.html',
})
export class TodoComponent {
  // Поля формы — двусторонняя привязка [(ngModel)]
  newText = '';
  newStatus: 'active' | 'done' = 'active';

  readonly filterOptions = (Object.keys(FILTERS) as FilterKey[]).map((key) => ({
    key,
    label: FILTERS[key].label,
  }));
  readonly sortOptions = (Object.keys(SORTS) as SortKey[]).map((key) => ({
    key,
    label: SORTS[key].label,
  }));

  // Состояние фильтров и сортировки — потоки RxJS
  readonly filters$ = new BehaviorSubject<FilterKey[]>(Object.keys(FILTERS) as FilterKey[]);
  readonly sort$ = new BehaviorSubject<SortKey>('newFirst');

  readonly stats$: Observable<TodoStats>;
  readonly visible$: Observable<Todo[]>;

  // Сервис приходит через Dependency Injection (конструктор)
  constructor(private readonly todoService: TodoService) {
    this.stats$ = this.todoService.todos$.pipe(map(getStats));
    this.visible$ = combineLatest([this.todoService.todos$, this.filters$, this.sort$]).pipe(
      map(([todos, filters, sort]) => getVisibleTodos(todos, filters, sort))
    );
  }

  add(): void {
    const text = this.newText.trim();
    if (!text) return;
    this.todoService.add(text, this.newStatus === 'done');
    this.newText = '';
    this.newStatus = 'active';
  }

  toggle(id: string): void {
    this.todoService.toggle(id);
  }

  remove(id: string): void {
    this.todoService.remove(id);
  }

  isFilterOn(key: FilterKey): boolean {
    return this.filters$.value.includes(key);
  }

  toggleFilter(key: FilterKey): void {
    const current = this.filters$.value;
    this.filters$.next(current.includes(key) ? current.filter((k) => k !== key) : [...current, key]);
  }

  setSort(key: SortKey): void {
    this.sort$.next(key);
  }

  trackById(_index: number, todo: Todo): string {
    return todo.id;
  }
}
