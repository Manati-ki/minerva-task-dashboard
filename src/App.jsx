import { useState } from 'react'
import { useEntries } from './hooks/useEntries'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import EntryModal from './components/EntryModal'
import StatCards from './components/StatCards'
import EarningsChart from './components/EarningsChart'
import PlatformPerformance from './components/PlatformPerformance'
import GoalProgress from './components/GoalProgress'
import RecentEntries from './components/RecentEntries'
import EntryList from './components/EntryList'
import EntryFilters from './components/EntryFilters'
import CalendarView from './components/CalendarView'
import AnalyticsView from './components/AnalyticsView'
import PlatformsView from './components/PlatformsView'
import ReportsView from './components/ReportsView'
import SettingsView from './components/SettingsView'
import './App.css'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function App() {
  const {
    entries,
    allEntries,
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
  } = useEntries()

  const [activeView, setActiveView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalKey, setModalKey] = useState(0)

  function handleFilterPlatform(platform) {
    setFilters({ ...filters, platform })
    setActiveView('entries')
  }

  return (
    <div className="app-layout">
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="app-main">
        <Header
          activeView={activeView}
          theme={theme}
          onToggleTheme={toggleTheme}
          onAddEntry={() => { setModalOpen(true); setModalKey((k) => k + 1) }}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
        />

        <div className="app-content">
          {activeView === 'dashboard' && (
            <>
              <div className="greeting">
                <h1>{getGreeting()} 👋</h1>
                <p className="greeting-subtitle">Here's your work overview.</p>
              </div>

              <StatCards
                grandTotal={grandTotal}
                totalsByPlatform={totalsByPlatform}
                entries={entries}
                previousPeriod={previousPeriod}
              />

              <div className="dashboard-grid">
                <EarningsChart entries={allEntries} />
                <GoalProgress monthlyEarnings={monthlyEarnings} />
              </div>

              <div className="section">
                <PlatformPerformance
                  totalsByPlatform={totalsByPlatform}
                  onFilterPlatform={handleFilterPlatform}
                />
              </div>

              <div className="section">
                <RecentEntries
                  entries={entries}
                  onUpdate={updateEntry}
                  onDelete={deleteEntry}
                  onViewAll={() => setActiveView('entries')}
                />
              </div>
            </>
          )}

          {activeView === 'entries' && (
            <>
              <div className="section">
                <div className="section-header">
                  <h2>Work Entries</h2>
                  <button className="btn btn-primary" onClick={() => { setModalOpen(true); setModalKey((k) => k + 1) }}>
                    + Add Entry
                  </button>
                </div>
                <div className="section" style={{ marginBottom: '16px' }}>
                  <EntryFilters filters={filters} onChange={setFilters} />
                </div>
                <EntryList entries={entries} onUpdate={updateEntry} onDelete={deleteEntry} />
              </div>
            </>
          )}

          {activeView === 'calendar' && (
            <CalendarView entries={allEntries} />
          )}

          {activeView === 'analytics' && (
            <AnalyticsView
              entries={allEntries}
              grandTotal={grandTotal}
            />
          )}

          {activeView === 'platforms' && (
            <PlatformsView entries={allEntries} totalsByPlatform={totalsByPlatform} />
          )}

          {activeView === 'reports' && (
            <ReportsView entries={allEntries} />
          )}

          {activeView === 'settings' && (
            <SettingsView theme={theme} onToggleTheme={toggleTheme} />
          )}
        </div>
      </main>

      <EntryModal
        key={modalKey}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addEntry}
      />
    </div>
  )
}
