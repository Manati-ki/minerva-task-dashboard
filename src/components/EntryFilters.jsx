import { DEFAULT_PLATFORMS } from '../data/platforms'
import { IconX } from './Icons'

export default function EntryFilters({ filters, onChange }) {
  const hasFilters = filters.platform || filters.from || filters.to || filters.search

  return (
    <div className="filter-bar">
      <div className="form-group" style={{ flex: 1, minWidth: '180px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="Search entries..."
          value={filters.search || ''}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          aria-label="Search entries"
        />
      </div>

      <div className="form-group">
        <select
          className="form-select"
          value={filters.platform}
          onChange={(e) => onChange({ ...filters, platform: e.target.value })}
          aria-label="Filter by platform"
        >
          <option value="">All platforms</option>
          {DEFAULT_PLATFORMS.map((p) => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <input
          type="date"
          className="form-input"
          value={filters.from}
          onChange={(e) => onChange({ ...filters, from: e.target.value })}
          aria-label="From date"
        />
      </div>

      <div className="form-group">
        <input
          type="date"
          className="form-input"
          value={filters.to}
          onChange={(e) => onChange({ ...filters, to: e.target.value })}
          aria-label="To date"
        />
      </div>

      {hasFilters && (
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => onChange({ platform: '', from: '', to: '', search: '' })}
          aria-label="Clear all filters"
        >
          <IconX style={{ width: 14, height: 14 }} />
          Clear
        </button>
      )}
    </div>
  )
}
