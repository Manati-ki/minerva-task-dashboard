import { useMemo } from 'react'
import { groupByMonth } from '../utils/monthlyTotals'

function getDayOfWeek(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'long' })
}

export default function AnalyticsView({ entries, grandTotal }) {
  const analytics = useMemo(() => {
    if (entries.length === 0) return null

    const totalEarnings = grandTotal.earnings
    const totalHours = grandTotal.hours
    const avgRate = totalHours > 0 ? totalEarnings / totalHours : 0

    const months = groupByMonth(entries)
    const currentMonth = months[months.length - 1]
    const previousMonth = months.length >= 2 ? months[months.length - 2] : null

    const monthOverMonth = previousMonth && previousMonth.earnings > 0
      ? ((currentMonth.earnings - previousMonth.earnings) / previousMonth.earnings) * 100
      : null

    const platformEntries = {}
    for (const e of entries) {
      if (!platformEntries[e.platform]) platformEntries[e.platform] = []
      platformEntries[e.platform].push(e)
    }

    let bestPlatform = null
    let bestPlatformEarnings = 0
    for (const [name, platEntries] of Object.entries(platformEntries)) {
      const earnings = platEntries.reduce((sum, e) => sum + Number(e.earnings), 0)
      if (earnings > bestPlatformEarnings) {
        bestPlatformEarnings = earnings
        bestPlatform = name
      }
    }

    const dayEarnings = {}
    const dayCounts = {}
    for (const e of entries) {
      const day = getDayOfWeek(e.date)
      dayEarnings[day] = (dayEarnings[day] || 0) + Number(e.earnings)
      dayCounts[day] = (dayCounts[day] || 0) + 1
    }
    let bestDay = null
    let bestDayEarnings = 0
    for (const [day, earnings] of Object.entries(dayEarnings)) {
      if (earnings > bestDayEarnings) {
        bestDayEarnings = earnings
        bestDay = day
      }
    }

    const dateSet = new Set(entries.map((e) => e.date))
    const uniqueDays = dateSet.size

    return {
      totalEarnings,
      totalHours,
      avgRate,
      currentMonth,
      previousMonth,
      monthOverMonth,
      bestPlatform,
      bestPlatformEarnings,
      bestDay,
      bestDayEarnings,
      uniqueDays,
      totalEntries: entries.length,
      platformCount: Object.keys(platformEntries).length,
    }
  }, [entries, grandTotal])

  if (!analytics) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <p className="empty-state-title">No analytics yet</p>
          <p className="empty-state-desc">Add work entries to see detailed analytics and insights.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="stat-cards" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-card-label">Total Earnings</div>
          <div className="stat-card-value">${analytics.totalEarnings.toFixed(2)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Total Hours</div>
          <div className="stat-card-value">{analytics.totalHours.toFixed(1)}h</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Avg Rate</div>
          <div className="stat-card-value">${analytics.avgRate.toFixed(2)}/hr</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Work Days</div>
          <div className="stat-card-value">{analytics.uniqueDays}</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Key Insights</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border-secondary)' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Best Platform</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {analytics.bestPlatform} (${analytics.bestPlatformEarnings.toFixed(2)})
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border-secondary)' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Most Productive Day</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {analytics.bestDay} (${analytics.bestDayEarnings.toFixed(2)})
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border-secondary)' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Active Platforms</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {analytics.platformCount}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Total Entries</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {analytics.totalEntries}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Monthly Breakdown</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {groupByMonth(entries).slice(-6).reverse().map((m) => (
              <div key={m.month} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--color-border-secondary)' }}>
                <div>
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>{m.month}</span>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', marginLeft: '8px' }}>
                    {m.hours.toFixed(1)}h
                  </span>
                </div>
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
                  ${m.earnings.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
