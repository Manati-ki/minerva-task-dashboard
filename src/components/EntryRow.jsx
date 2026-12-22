import { useState, useRef } from 'react'
import { IconEdit, IconTrash } from './Icons'

export default function EntryRow({ entry, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [hours, setHours] = useState(entry.hours)
  const [earnings, setEarnings] = useState(entry.earnings)
  const editButtonRef = useRef(null)

  function save() {
    onUpdate(entry.id, { hours, earnings })
    setEditing(false)
    editButtonRef.current?.focus()
  }

  function cancel() {
    setHours(entry.hours)
    setEarnings(entry.earnings)
    setEditing(false)
    editButtonRef.current?.focus()
  }

  const hourlyRate = Number(entry.hours) > 0
    ? (Number(entry.earnings) / Number(entry.hours)).toFixed(2)
    : '0.00'

  if (editing) {
    return (
      <tr>
        <td>{entry.date}</td>
        <td><span className="badge badge-purple">{entry.platform}</span></td>
        <td>
          <label>
            <span className="sr-only">Hours for {entry.date} {entry.platform}</span>
            <input
              type="number"
              step="0.25"
              className="form-input"
              style={{ width: '80px', height: '32px', fontSize: '13px' }}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </label>
        </td>
        <td>
          <label>
            <span className="sr-only">Earnings for {entry.date} {entry.platform}</span>
            <input
              type="number"
              step="0.01"
              className="form-input"
              style={{ width: '80px', height: '32px', fontSize: '13px' }}
              value={earnings}
              onChange={(e) => setEarnings(e.target.value)}
            />
          </label>
        </td>
        <td>${hourlyRate}</td>
        <td className="actions">
          <button className="btn btn-primary btn-sm" onClick={save}>Save</button>
          {' '}
          <button className="btn btn-ghost btn-sm" onClick={cancel}>Cancel</button>
        </td>
      </tr>
    )
  }

  return (
    <>
      <tr>
        <td style={{ color: 'var(--color-text-secondary)' }}>{entry.date}</td>
        <td><span className="badge badge-purple">{entry.platform}</span></td>
        <td style={{ fontVariantNumeric: 'tabular-nums' }}>{Number(entry.hours).toFixed(2)}h</td>
        <td style={{ fontWeight: 500, color: 'var(--color-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
          ${Number(entry.earnings).toFixed(2)}
        </td>
        <td style={{ fontVariantNumeric: 'tabular-nums' }}>${hourlyRate}</td>
        <td className="actions">
          <button
            ref={editButtonRef}
            className="btn btn-ghost btn-icon"
            onClick={() => setEditing(true)}
            aria-label={`Edit entry for ${entry.date} ${entry.platform}`}
            title="Edit"
          >
            <IconEdit />
          </button>
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => onDelete(entry.id)}
            aria-label={`Delete entry for ${entry.date} ${entry.platform}`}
            title="Delete"
          >
            <IconTrash />
          </button>
        </td>
      </tr>
      <tr className="entry-mobile-card-row" style={{ display: 'none' }}>
        <td colSpan={6} style={{ padding: 0, border: 'none' }}>
          <div className="entry-mobile-card">
            <div className="entry-mobile-card-header">
              <span className="badge badge-purple">{entry.platform}</span>
              <span style={{ fontSize: '13px', color: 'var(--color-text-tertiary)' }}>{entry.date}</span>
            </div>
            <div className="entry-mobile-card-details">
              <div className="entry-mobile-card-detail">
                <span className="entry-mobile-card-detail-label">Hours</span>
                <span className="entry-mobile-card-detail-value">{Number(entry.hours).toFixed(2)}h</span>
              </div>
              <div className="entry-mobile-card-detail">
                <span className="entry-mobile-card-detail-label">Earnings</span>
                <span className="entry-mobile-card-detail-value">${Number(entry.earnings).toFixed(2)}</span>
              </div>
              <div className="entry-mobile-card-detail">
                <span className="entry-mobile-card-detail-label">Rate</span>
                <span className="entry-mobile-card-detail-value">${hourlyRate}/hr</span>
              </div>
            </div>
            <div className="entry-mobile-card-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>
                <IconEdit /> Edit
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => onDelete(entry.id)}>
                <IconTrash /> Delete
              </button>
            </div>
          </div>
        </td>
      </tr>
    </>
  )
}
