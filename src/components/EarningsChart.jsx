import { useState, useMemo } from 'react'

function getWeekData(entries) {
  const now = new Date()
  const weeks = []
  for (let i = 3; i >= 0; i--) {
    const start = new Date(now)
    start.setDate(now.getDate() - now.getDay() - (i * 7))
    const end = new Date(start)
    end.setDate(start.getDate() + 6)

    const weekEntries = entries.filter((e) => {
      const d = new Date(e.date)
      return d >= start && d <= end
    })

    const earnings = weekEntries.reduce((sum, e) => sum + Number(e.earnings), 0)
    const label = `${start.getMonth() + 1}/${start.getDate()}`
    weeks.push({ label, earnings })
  }
  return weeks
}

function getMonthData(entries) {
  const now = new Date()
  const months = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-US', { month: 'short' })

    const monthEntries = entries.filter((e) => e.date.slice(0, 7) === key)
    const earnings = monthEntries.reduce((sum, e) => sum + Number(e.earnings), 0)
    months.push({ label, earnings })
  }
  return months
}

function getQuarterData(entries) {
  const now = new Date()
  const quarters = []
  for (let i = 3; i >= 0; i--) {
    const qDate = new Date(now.getFullYear(), now.getMonth() - (i * 3), 1)
    const qStart = `${qDate.getFullYear()}-${String(qDate.getMonth() + 1).padStart(2, '0')}`
    const qEnd = new Date(qDate.getFullYear(), qDate.getMonth() + 3, 0)
    const qEndKey = `${qEnd.getFullYear()}-${String(qEnd.getMonth() + 1).padStart(2, '0')}`

    const quarterEntries = entries.filter((e) => {
      return e.date.slice(0, 7) >= qStart && e.date.slice(0, 7) <= qEndKey
    })

    const earnings = quarterEntries.reduce((sum, e) => sum + Number(e.earnings), 0)
    const label = `Q${Math.floor(qDate.getMonth() / 3) + 1}`
    quarters.push({ label, earnings })
  }
  return quarters
}

function getYearData(entries) {
  const now = new Date()
  const years = []
  for (let i = 2; i >= 0; i--) {
    const year = now.getFullYear() - i
    const yearEntries = entries.filter((e) => e.date.startsWith(String(year)))
    const earnings = yearEntries.reduce((sum, e) => sum + Number(e.earnings), 0)
    years.push({ label: String(year), earnings })
  }
  return years
}

const PERIODS = {
  week: { label: 'Week', getData: getWeekData },
  month: { label: 'Month', getData: getMonthData },
  quarter: { label: '3 Months', getData: getQuarterData },
  year: { label: 'Year', getData: getYearData },
}

export default function EarningsChart({ entries }) {
  const [period, setPeriod] = useState('month')
  const [hoveredBar, setHoveredBar] = useState(null)

  const data = useMemo(() => {
    return PERIODS[period].getData(entries)
  }, [entries, period])

  const maxEarnings = Math.max(...data.map((d) => d.earnings), 1)

  const hasData = entries.length > 0

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Earnings Overview</h3>
        </div>
        <div className="period-tabs" role="tablist" aria-label="Time period">
          {Object.entries(PERIODS).map(([key, { label }]) => (
            <button
              key={key}
              role="tab"
              aria-selected={period === key}
              className={`period-tab ${period === key ? 'active' : ''}`}
              onClick={() => setPeriod(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {!hasData ? (
        <div className="empty-state" style={{ padding: '32px 16px' }}>
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <p className="empty-state-title">No earnings data</p>
          <p className="empty-state-desc">Add work entries to see your earnings chart.</p>
        </div>
      ) : (
        <div className="chart-container" role="img" aria-label="Earnings chart">
          {data.map((d, i) => (
            <div key={i} className="chart-bar-wrapper">
              <div
                className="chart-bar"
                style={{ height: `${maxEarnings > 0 ? (d.earnings / maxEarnings) * 100 : 0}%` }}
                onMouseEnter={() => setHoveredBar(i)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {hoveredBar === i && (
                  <div className="chart-tooltip">${d.earnings.toFixed(2)}</div>
                )}
              </div>
              <span className="chart-bar-label">{d.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
