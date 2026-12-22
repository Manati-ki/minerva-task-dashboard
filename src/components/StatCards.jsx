import { IconDollar, IconClock, IconTarget, IconGlobe } from './Icons'

function formatHours(totalHours) {
  const h = Math.floor(totalHours)
  const m = Math.round((totalHours - h) * 60)
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

function TrendBadge({ current, previous, suffix = '' }) {
  if (previous === 0 && current === 0) {
    return <span className="stat-card-trend neutral">No data yet</span>
  }
  if (previous === 0) {
    return <span className="stat-card-trend positive">New</span>
  }
  const change = ((current - previous) / previous) * 100
  const isPositive = change >= 0
  const rounded = Math.abs(change).toFixed(1)
  return (
    <span className={`stat-card-trend ${isPositive ? 'positive' : 'negative'}`}>
      {isPositive ? '↑' : '↓'} {rounded}%{suffix}
    </span>
  )
}

export default function StatCards({ grandTotal, totalsByPlatform, entries, previousPeriod }) {
  const totalEarnings = grandTotal.earnings
  const totalHours = grandTotal.hours
  const avgRate = totalHours > 0 ? totalEarnings / totalHours : 0
  const activePlatforms = Object.keys(totalsByPlatform).length

  const prevEarnings = previousPeriod?.earnings || 0
  const prevHours = previousPeriod?.hours || 0
  const prevAvgRate = previousPeriod?.hours > 0 ? previousPeriod.earnings / previousPeriod.hours : 0

  return (
    <div className="stat-cards">
      <div className="stat-card">
        <div className="stat-card-icon accent">
          <IconDollar />
        </div>
        <div className="stat-card-label">Total Earnings</div>
        <div className="stat-card-value">${totalEarnings.toFixed(2)}</div>
        <TrendBadge current={totalEarnings} previous={prevEarnings} suffix=" this period" />
      </div>

      <div className="stat-card">
        <div className="stat-card-icon success">
          <IconClock />
        </div>
        <div className="stat-card-label">Hours Worked</div>
        <div className="stat-card-value">{formatHours(totalHours)}</div>
        <TrendBadge current={totalHours} previous={prevHours} suffix=" this period" />
      </div>

      <div className="stat-card">
        <div className="stat-card-icon warning">
          <IconTarget />
        </div>
        <div className="stat-card-label">Avg Hourly Rate</div>
        <div className="stat-card-value">${avgRate.toFixed(2)}/hr</div>
        <TrendBadge current={avgRate} previous={prevAvgRate} />
      </div>

      <div className="stat-card">
        <div className="stat-card-icon info">
          <IconGlobe />
        </div>
        <div className="stat-card-label">Active Platforms</div>
        <div className="stat-card-value">{activePlatforms}</div>
        <span className="stat-card-trend neutral">{entries.length} total entries</span>
      </div>
    </div>
  )
}
