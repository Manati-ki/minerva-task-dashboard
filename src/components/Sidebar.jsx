import { IconDashboard, IconEntries, IconCalendar, IconAnalytics, IconPlatforms, IconReports, IconSettings } from './Icons'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: IconDashboard },
  { id: 'entries', label: 'Work Entries', icon: IconEntries },
  { id: 'calendar', label: 'Calendar', icon: IconCalendar },
]

const INSIGHT_ITEMS = [
  { id: 'analytics', label: 'Analytics', icon: IconAnalytics },
  { id: 'platforms', label: 'Platforms', icon: IconPlatforms },
  { id: 'reports', label: 'Reports', icon: IconReports },
]

const MANAGEMENT_ITEMS = [
  { id: 'settings', label: 'Settings', icon: IconSettings },
]

export default function Sidebar({ activeView, onViewChange, isOpen, onClose }) {
  function handleClick(viewId) {
    onViewChange(viewId)
    onClose()
  }

  function NavItem({ item }) {
    return (
      <button
        className={`sidebar-item ${activeView === item.id ? 'active' : ''}`}
        onClick={() => handleClick(item.id)}
        aria-current={activeView === item.id ? 'page' : undefined}
      >
        <item.icon />
        {item.label}
      </button>
    )
  }

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 14V4l5 5.5L14 4v10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="sidebar-logo-text">Minerva</span>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Overview</div>
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.id} item={item} />
          ))}

          <div className="sidebar-section-label">Insights</div>
          {INSIGHT_ITEMS.map((item) => (
            <NavItem key={item.id} item={item} />
          ))}

          <div className="sidebar-section-label">Management</div>
          {MANAGEMENT_ITEMS.map((item) => (
            <NavItem key={item.id} item={item} />
          ))}
        </nav>
      </aside>
    </>
  )
}
