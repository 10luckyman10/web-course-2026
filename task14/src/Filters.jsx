import { memo } from 'react'
import { FILTERS } from './model.js'

/**
 * @param {string[]} filters - ключи включённых фильтров
 * @param {(key: string) => void} onToggle - включить/выключить фильтр
 */
function Filters({ filters, onToggle }) {
  return (
    <div className="filter-checkboxes">
      {Object.entries(FILTERS).map(([key, { label }]) => (
        <label key={key}>
          <input
            type="checkbox"
            checked={filters.includes(key)}
            onChange={() => onToggle(key)}
          />
          {label}
        </label>
      ))}
    </div>
  )
}

export default memo(Filters)