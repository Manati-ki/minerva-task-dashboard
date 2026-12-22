import { IconPlus, IconSun, IconMoon, IconMenu } from './Icons'

const VIEW_TITLES = {
  dashboard: 'Dashboard',
  entries: 'Work Entries',
  calendar: 'Calendar',
  analytics: 'Analytics',
  platforms: 'Platforms',
  reports: 'Reports',
  settings: 'Settings',
}

export default function Header({ activeView, theme, onToggleTheme, onAddEntry, onToggleSidebar }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button
          className="mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
        >
          <IconMenu />
        </button>
        <h2 className="header-page-title">{VIEW_TITLES[activeView] || 'Dashboard'}</h2>
      </div>

      <div className="header-right">
        <button className="btn btn-primary" onClick={onAddEntry}>
          <IconPlus />
          <span>Add Entry</span>
        </button>
        <button
          className="header-icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
      </div>
    </header>
  )
}
