import { useState, useMemo } from 'react'
import { IconChevronLeft, IconChevronRight } from './Icons'

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

export default function CalendarView({ entries }) {
  const now = new Date()
  const [currentYear, setCurrentYear] = useState(now.getFullYear())
  const [currentMonth, setCurrentMonth] = useState(now.getMonth())
  const [selectedDate, setSelectedDate] = useState(null)

  const entryDates = useMemo(() => {
    const dates = new Set()
    for (const e of entries) {
      dates.add(e.date)
    }
    return dates
  }, [entries])

  const today = now.toISOString().slice(0, 10)

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  const prevMonthDays = getDaysInMonth(
    currentMonth === 0 ? currentYear - 1 : currentYear,
    currentMonth === 0 ? 11 : currentMonth - 1
  )

  const calendarDays = []

  for (let i = firstDay - 1; i >= 0; i--) {
    const day = prevMonthDays - i
    const m = currentMonth === 0 ? 11 : currentMonth - 1
    const y = currentMonth === 0 ? currentYear - 1 : currentYear
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    calendarDays.push({ day, dateStr, otherMonth: true })
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    calendarDays.push({ day, dateStr, otherMonth: false })
  }

  const remaining = 42 - calendarDays.length
  for (let day = 1; day <= remaining; day++) {
    const m = currentMonth === 11 ? 0 : currentMonth + 1
    const y = currentMonth === 11 ? currentYear + 1 : currentYear
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    calendarDays.push({ day, dateStr, otherMonth: true })
  }

  function prevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  function nextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const selectedEntries = selectedDate
    ? entries.filter((e) => e.date === selectedDate)
    : []

  return (
    <div>
      <div className="card" style={{ marginBottom: '16px' }}>
        <div className="card-header">
          <button className="btn btn-ghost btn-icon" onClick={prevMonth} aria-label="Previous month">
            <IconChevronLeft />
          </button>
          <h3 className="card-title" style={{ fontSize: '16px' }}>{monthName}</h3>
          <button className="btn btn-ghost btn-icon" onClick={nextMonth} aria-label="Next month">
            <IconChevronRight />
          </button>
        </div>

        <div className="calendar-grid">
          {DAY_NAMES.map((name) => (
            <div key={name} className="calendar-header-cell">{name}</div>
          ))}
          {calendarDays.map((d, i) => (
            <button
              key={i}
              className={`calendar-day ${d.otherMonth ? 'other-month' : ''} ${d.dateStr === today ? 'today' : ''} ${d.dateStr === selectedDate ? 'selected' : ''} ${entryDates.has(d.dateStr) ? 'has-entry' : ''}`}
              onClick={() => setSelectedDate(d.dateStr === selectedDate ? null : d.dateStr)}
              aria-label={`${d.dateStr}${entryDates.has(d.dateStr) ? ', has entries' : ''}`}
            >
              {d.day}
            </button>
          ))}
        </div>
      </div>

      {selectedDate && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">{selectedDate}</h3>
            <span className="badge badge-neutral">{selectedEntries.length} entries</span>
          </div>
          {selectedEntries.length === 0 ? (
            <p style={{ fontSize: '14px', color: 'var(--color-text-tertiary)', padding: '8px 0' }}>
              No entries for this day.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selectedEntries.map((e) => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'var(--color-bg-tertiary)', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="badge badge-purple">{e.platform}</span>
                    <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                      {Number(e.hours).toFixed(2)}h
                    </span>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    ${Number(e.earnings).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
