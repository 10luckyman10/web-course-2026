'use client';

/**
 * Панель фильтров: тип, категория, диапазон дат.
 * @param {{
 *   filter: { type: string, categoryId: string, from: string, to: string },
 *   categories: Array<{ id: number, name: string }>,
 *   onChange: (changes: object) => void,
 *   onReset: () => void
 * }} props
 */
export default function FiltersPanel({ filter, categories, onChange, onReset }) {
  return (
    <section className="card">
      <h2>Фильтры</h2>
      <div className="filters">
        <select value={filter.type} onChange={(e) => onChange({ type: e.target.value })}>
          <option value="all">Все операции</option>
          <option value="income">Только доходы</option>
          <option value="expense">Только расходы</option>
        </select>

        <select value={filter.categoryId} onChange={(e) => onChange({ categoryId: e.target.value })}>
          <option value="">Все категории</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <label>
          с <input type="date" value={filter.from} onChange={(e) => onChange({ from: e.target.value })} />
        </label>
        <label>
          по <input type="date" value={filter.to} onChange={(e) => onChange({ to: e.target.value })} />
        </label>

        <button type="button" onClick={onReset}>
          Сбросить
        </button>
      </div>
    </section>
  );
}
