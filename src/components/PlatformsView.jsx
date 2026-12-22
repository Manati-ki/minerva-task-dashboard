import { useMemo } from 'react'

export default function PlatformsView({ entries, totalsByPlatform }) {
  const platformDetails = useMemo(() => {
    const details = []
    for (const [name, totals] of Object.entries(totalsByPlatform)) {
      const platformEntries = entries.filter((e) => e.platform === name)
      const avgRate = totals.hours > 0 ? totals.earnings / totals.hours : 0
      details.push({
        name,
        earnings: totals.earnings,
        hours: totals.hours,
        avgRate,
        entryCount: platformEntries.length,
      })
    }
    return details.sort((a, b) => b.earnings - a.earnings)
  }, [entries, totalsByPlatform])

  if (platformDetails.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <p className="empty-state-title">No platforms yet</p>
          <p className="empty-state-desc">Add work entries to see platform performance details.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {platformDetails.map((p) => (
          <div key={p.name} className="card">
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                {p.name}
              </h3>
              <span className="badge badge-neutral">{p.entryCount} entries</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Total Earned</span>
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-success)' }}>
                  ${p.earnings.toFixed(2)}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Hours Worked</span>
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                  {p.hours.toFixed(2)}h
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Avg Rate</span>
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                  ${p.avgRate.toFixed(2)}/hr
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
