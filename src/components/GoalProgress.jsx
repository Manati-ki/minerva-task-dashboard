import { useState, useEffect } from 'react'

const GOAL_STORAGE_KEY = 'minerva-goal'

function loadGoal() {
  try {
    const raw = localStorage.getItem(GOAL_STORAGE_KEY)
    return raw ? JSON.parse(raw) : { monthly: 2000 }
  } catch {
    return { monthly: 2000 }
  }
}

function saveGoal(goal) {
  localStorage.setItem(GOAL_STORAGE_KEY, JSON.stringify(goal))
}

export default function GoalProgress({ monthlyEarnings }) {
  const [goal, setGoal] = useState(loadGoal)
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState(String(goal.monthly))

  useEffect(() => {
    saveGoal(goal)
  }, [goal])

  const percentage = goal.monthly > 0
    ? Math.min((monthlyEarnings / goal.monthly) * 100, 100)
    : 0
  const remaining = Math.max(goal.monthly - monthlyEarnings, 0)

  function handleSave() {
    const val = parseFloat(inputValue)
    if (!isNaN(val) && val > 0) {
      setGoal({ monthly: val })
    }
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setInputValue(String(goal.monthly))
      setEditing(false)
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Monthly Goal</h3>
        {!editing && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setInputValue(String(goal.monthly)); setEditing(true) }}>
            Edit
          </button>
        )}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
          ${monthlyEarnings.toFixed(2)}
        </span>
        <span style={{ fontSize: '14px', color: 'var(--color-text-tertiary)', marginLeft: '4px' }}>
          / ${editing ? '' : goal.monthly.toLocaleString()}
          {editing && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginLeft: '4px' }}>
              <input
                className="form-input"
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{ width: '100px', height: '28px', fontSize: '13px', display: 'inline-block' }}
                aria-label="Monthly earnings goal"
              />
              <button className="btn btn-primary btn-sm" onClick={handleSave}>Save</button>
            </span>
          )}
        </span>
      </div>

      <div className="progress-bar" style={{ marginBottom: '10px' }}>
        <div
          className={`progress-bar-fill ${percentage >= 100 ? 'success' : 'accent'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '13px', fontWeight: 500, color: percentage >= 100 ? 'var(--color-success)' : 'var(--color-text-secondary)' }}>
          {Math.round(percentage)}% complete
        </span>
        {remaining > 0 && (
          <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>
            ${remaining.toFixed(2)} remaining
          </span>
        )}
        {percentage >= 100 && (
          <span style={{ fontSize: '12px', color: 'var(--color-success)', fontWeight: 500 }}>
            Goal reached!
          </span>
        )}
      </div>
    </div>
  )
}
