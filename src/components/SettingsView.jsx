export default function SettingsView({ theme, onToggleTheme }) {
  return (
    <div>
      <div className="card" style={{ marginBottom: '16px' }}>
        <div className="settings-section">
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
            Appearance
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--color-border-secondary)' }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>Theme</div>
              <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)' }}>Select your preferred color scheme</div>
            </div>
            <button className="btn btn-secondary" onClick={onToggleTheme}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="settings-section">
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
            Data
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--color-border-secondary)' }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>Local Storage</div>
              <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)' }}>Your data is stored locally in your browser</div>
            </div>
            <span className="badge badge-green">Active</span>
          </div>
        </div>
      </div>
    </div>
  )
}
