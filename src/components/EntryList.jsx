import { useState } from 'react'
import EntryRow from './EntryRow'
import { downloadCsv, entriesToCsv } from '../utils/exportCsv'
import { sortEntries } from '../utils/sortEntries'
import { IconDownload, IconSort } from './Icons'

export default function EntryList({ entries, onUpdate, onDelete }) {
  const [sortBy, setSortBy] = useState('date')
  const [direction, setDirection] = useState('desc')

  if (entries.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            </svg>
          </div>
          <p className="empty-state-title">No work logged yet</p>
          <p className="empty-state-desc">Start tracking your work to see entries here.</p>
        </div>
      </div>
    )
  }

  const sorted = sortEntries(entries, sortBy, direction)

  function handleExport() {
    downloadCsv(entriesToCsv(sorted), 'minerva-entries.csv')
  }

  function toggleDirection() {
    setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Entries</h3>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <select
            className="form-select"
            style={{ width: 'auto', height: '32px', fontSize: '12px', minWidth: '100px' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort entries by"
          >
            <option value="date">Date</option>
            <option value="platform">Platform</option>
            <option value="hours">Hours</option>
            <option value="earnings">Earnings</option>
          </select>
          <button
            className="btn btn-ghost btn-sm"
            onClick={toggleDirection}
            aria-label={`Sort ${direction === 'asc' ? 'descending' : 'ascending'}`}
            title={direction === 'asc' ? 'Sort descending' : 'Sort ascending'}
          >
            <IconSort style={{ width: 14, height: 14 }} />
            {direction === 'asc' ? '↑' : '↓'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleExport}>
            <IconDownload style={{ width: 13, height: 13 }} />
            CSV
          </button>
        </div>
      </div>

      <div className="entry-table-wrapper">
        <table className="entry-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Platform</th>
              <th>Hours</th>
              <th>Earnings</th>
              <th>$/hr</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((e) => (
              <EntryRow key={e.id} entry={e} onUpdate={onUpdate} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>


    </div>
  )
}
