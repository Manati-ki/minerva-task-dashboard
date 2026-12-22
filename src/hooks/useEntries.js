import { useState, useEffect, useMemo } from 'react'

const STORAGE_KEY = 'minerva-entries'
const THEME_STORAGE_KEY = 'minerva-theme'

export function useEntries() {
  const [entries, setEntries] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [filters, setFilters] = useState({ platform: '', from: '', to: '', search: '' })

  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY)
      if (stored) return stored
    } catch { /* ignore */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }, [entries])

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  const addEntry = (entry) => {
    setEntries((prev) => [
      ...prev,
      { ...entry, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
    ])
  }

  const updateEntry = (id, changes) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...changes } : e))
    )
  }

  const deleteEntry = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }

  const filteredEntries = useMemo(() => {
    return entries.filter((e) => {
      if (filters.platform && e.platform !== filters.platform) return false
      if (filters.from && e.date < filters.from) return false
      if (filters.to && e.date > filters.to) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        const match =
          e.platform.toLowerCase().includes(q) ||
          e.date.includes(q) ||
          String(e.hours).includes(q) ||
          String(e.earnings).includes(q)
        if (!match) return false
      }
      return true
    })
  }, [entries, filters])

  const totalsByPlatform = useMemo(() => {
    const totals = {}
    for (const e of filteredEntries) {
      if (!totals[e.platform]) totals[e.platform] = { hours: 0, earnings: 0 }
      totals[e.platform].hours += Number(e.hours)
      totals[e.platform].earnings += Number(e.earnings)
    }
    return totals
  }, [filteredEntries])

  const grandTotal = useMemo(() => {
    return filteredEntries.reduce(
      (acc, e) => ({
        hours: acc.hours + Number(e.hours),
        earnings: acc.earnings + Number(e.earnings),
      }),
      { hours: 0, earnings: 0 }
    )
  }, [filteredEntries])

  const previousPeriod = useMemo(() => {
    const now = new Date()
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const lastMonth = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, '0')}`

    const prevEntries = entries.filter((e) => e.date.slice(0, 7) === lastMonth)
    const hours = prevEntries.reduce((sum, e) => sum + Number(e.hours), 0)
    const earnings = prevEntries.reduce((sum, e) => sum + Number(e.earnings), 0)

    return { hours, earnings }
  }, [entries])

  const monthlyEarnings = useMemo(() => {
    const now = new Date()
    const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    return entries
      .filter((e) => e.date.slice(0, 7) === thisMonth) // eslint-disable-line no-unused-vars
      .reduce((sum, e) => sum + Number(e.earnings), 0)
  }, [entries])

  return {
    entries: filteredEntries,
    allEntries: entries,
    filters,
    setFilters,
    addEntry,
    updateEntry,
    deleteEntry,
    totalsByPlatform,
    grandTotal,
    previousPeriod,
    monthlyEarnings,
    theme,
    toggleTheme,
  }
}
