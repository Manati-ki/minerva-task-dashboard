import { IconTrash } from './Icons'

export default function RecentEntries({ entries, onDelete, onViewAll }) {
  if (entries.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Work</h3>
        </div>
        <div className="empty-state" style={{ padding: '24px 16px' }}>
          <p className="empty-state-desc">No entries yet. Add your first work entry to get started.</p>
        </div>
      </div>
    )
  }

  const recent = entries.slice(0, 5)

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Work</h3>
        {entries.length > 5 && (
          <button className="btn btn-ghost btn-sm" onClick={onViewAll}>
            View all
          </button>
        )}
      </div>
      <table className="entry-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Platform</th>
            <th>Hours</th>
            <th>Earnings</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {recent.map((e) => (
            <tr key={e.id}>
              <td style={{ color: 'var(--color-text-secondary)' }}>{e.date}</td>
              <td><span className="badge badge-purple">{e.platform}</span></td>
              <td style={{ fontVariantNumeric: 'tabular-nums' }}>{Number(e.hours).toFixed(2)}h</td>
              <td style={{ fontWeight: 500, color: 'var(--color-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
                ${Number(e.earnings).toFixed(2)}
              </td>
              <td className="actions">
                <button
                  className="btn btn-ghost btn-icon"
                  onClick={() => onDelete(e.id)}
                  aria-label={`Delete entry for ${e.date} ${e.platform}`}
                  title="Delete"
                >
                  <IconTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
