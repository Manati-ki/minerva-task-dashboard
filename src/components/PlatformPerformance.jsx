const PLATFORM_COLORS = {
  DataAnnotation: 'var(--color-accent)',
  'Outlier AI': '#8b5cf6',
  Appen: '#a78bfa',
  Remotasks: '#c4b5fd',
  AligningTurn: '#ddd6fe',
}

function getPlatformColor(name) {
  return PLATFORM_COLORS[name] || 'var(--color-accent)'
}

export default function PlatformPerformance({ totalsByPlatform, onFilterPlatform }) {
  const platforms = Object.entries(totalsByPlatform)
    .sort(([, a], [, b]) => b.earnings - a.earnings)

  const maxEarnings = platforms.length > 0
    ? Math.max(...platforms.map(([, t]) => t.earnings))
    : 1

  if (platforms.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Platform Performance</h3>
        </div>
        <div className="empty-state" style={{ padding: '24px 16px' }}>
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <p className="empty-state-title">No platform data</p>
          <p className="empty-state-desc">Your earnings by platform will appear here.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Platform Performance</h3>
      </div>
      <div>
        {platforms.map(([name, totals]) => (
          <button
            key={name}
            className="platform-bar-row"
            onClick={() => onFilterPlatform?.(name)}
            style={{ width: '100%', cursor: 'pointer', background: 'none', border: 'none', padding: '10px 0', display: 'flex', alignItems: 'center', gap: '12px' }}
            aria-label={`Filter by ${name}: $${totals.earnings.toFixed(2)} earned`}
          >
            <span className="platform-bar-name">{name}</span>
            <div className="platform-bar-track">
              <div
                className="platform-bar-fill"
                style={{
                  width: `${maxEarnings > 0 ? (totals.earnings / maxEarnings) * 100 : 0}%`,
                  background: getPlatformColor(name),
                }}
              />
            </div>
            <span className="platform-bar-amount">${totals.earnings.toFixed(2)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
