import { useState, useEffect, useRef, useCallback } from 'react'
import { DEFAULT_PLATFORMS } from '../data/platforms'
import { IconX } from './Icons'

function getInitialState() {
  return {
    platform: DEFAULT_PLATFORMS[0].name,
    hours: '',
    earnings: '',
    date: new Date().toISOString().slice(0, 10),
    errors: {},
  }
}

export default function EntryModal({ isOpen, onClose, onAdd }) {
  const [state, setState] = useState(getInitialState)
  const firstInputRef = useRef(null)

  const setField = useCallback((field, value) => {
    setState((prev) => ({ ...prev, [field]: value, errors: { ...prev.errors, [field]: undefined } }))
  }, [])

  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  function validate() {
    const newErrors = {}
    if (!state.hours || Number(state.hours) <= 0) newErrors.hours = 'Enter valid hours'
    if (!state.earnings || Number(state.earnings) < 0) newErrors.earnings = 'Enter valid earnings'
    if (!state.date) newErrors.date = 'Select a date'
    setState((prev) => ({ ...prev, errors: newErrors }))
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onAdd({ platform: state.platform, hours: state.hours, earnings: state.earnings, date: state.date })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }} role="dialog" aria-modal="true" aria-label="Add work entry">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add Work Entry</h2>
          <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close dialog">
            <IconX />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label htmlFor="modal-platform" className="form-label">Platform</label>
              <select
                ref={firstInputRef}
                id="modal-platform"
                className="form-select"
                value={state.platform}
                onChange={(e) => setField('platform', e.target.value)}
              >
                {DEFAULT_PLATFORMS.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="modal-date" className="form-label">Date</label>
              <input
                id="modal-date"
                className="form-input"
                type="date"
                value={state.date}
                onChange={(e) => setField('date', e.target.value)}
              />
              {state.errors.date && <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>{state.errors.date}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label htmlFor="modal-hours" className="form-label">Hours</label>
                <input
                  id="modal-hours"
                  className="form-input"
                  type="number"
                  step="0.25"
                  min="0"
                  placeholder="0"
                  value={state.hours}
                  onChange={(e) => setField('hours', e.target.value)}
                />
                {state.errors.hours && <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>{state.errors.hours}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="modal-earnings" className="form-label">Earnings ($)</label>
                <input
                  id="modal-earnings"
                  className="form-input"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={state.earnings}
                  onChange={(e) => setField('earnings', e.target.value)}
                />
                {state.errors.earnings && <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>{state.errors.earnings}</span>}
              </div>
            </div>

            {state.hours && state.earnings && Number(state.hours) > 0 && (
              <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', padding: '8px 12px', background: 'var(--color-bg-tertiary)', borderRadius: '8px' }}>
                Hourly rate: <strong style={{ color: 'var(--color-text-primary)' }}>
                  ${(Number(state.earnings) / Number(state.hours)).toFixed(2)}/hr
                </strong>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Entry</button>
          </div>
        </form>
      </div>
    </div>
  )
}
