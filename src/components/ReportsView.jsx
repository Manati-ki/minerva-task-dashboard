import { useState, useMemo } from 'react'
import { downloadCsv, entriesToCsv } from '../utils/exportCsv'
import { IconDownload } from './Icons'

export default function ReportsView({ entries }) {
  const now = new Date()
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const prevMonth = now.getMonth() === 0
    ? `${now.getFullYear() - 1}-12`
    : `${now.getFullYear()}-${String(now.getMonth()).padStart(2, '0')}`
  const currentYear = String(now.getFullYear())

  const [range, setRange] = useState('all')

  const filteredEntries = useMemo(() => {
    switch (range) {
      case 'current-month':
        return entries.filter((e) => e.date.slice(0, 7) === currentMonth)
      case 'previous-month':
        return entries.filter((e) => e.date.slice(0, 7) === prevMonth)
      case 'current-year':
        return entries.filter((e) => e.date.startsWith(currentYear))
      default:
        return entries
    }
  }, [entries, range, currentMonth, prevMonth, currentYear])

  const totals = useMemo(() => {
    let hours = 0
    let earnings = 0
    for (const e of filteredEntries) {
      hours += Number(e.hours)
      earnings += Number(e.earnings)
    }
    const avgRate = hours > 0 ? earnings / hours : 0
    return { hours, earnings, avgRate, count: filteredEntries.length }
  }, [filteredEntries])

  function handleExport() {
    downloadCsv(entriesToCsv(filteredEntries), `minerva-entries-${range}.csv`)
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: '16px' }}>
        <div className="card-header">
          <h3 className="card-title">Report Summary</h3>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <select
              className="form-select"
              style={{ width: 'auto', height: '32px', fontSize: '13px' }}
              value={range}
              onChange={(e) => setRange(e.target.value)}
              aria-label="Report time range"
            >
              <option value="all">All time</option>
              <option value="current-month">Current month</option>
              <option value="previous-month">Previous month</option>
              <option value="current-year">Current year</option>
            </select>
            <button className="btn btn-primary btn-sm" onClick={handleExport}>
              <IconDownload style={{ width: 14, height: 14 }} />
              Export CSV
            </button>
          </div>
        </div>

        <div className="stat-cards" style={{ marginBottom: 0 }}>
          <div className="stat-card">
            <div className="stat-card-label">Earnings</div>
            <div className="stat-card-value" style={{ fontSize: '22px' }}>${totals.earnings.toFixed(2)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Hours</div>
            <div className="stat-card-value" style={{ fontSize: '22px' }}>{totals.hours.toFixed(1)}h</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Avg Rate</div>
            <div className="stat-card-value" style={{ fontSize: '22px' }}>${totals.avgRate.toFixed(2)}/hr</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Entries</div>
            <div className="stat-card-value" style={{ fontSize: '22px' }}>{totals.count}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
