import React from 'react'
import { TimerMode } from '../types'

interface Props {
  mode: TimerMode
  onModeChange: (mode: TimerMode) => void
  color: string
}

const MODES: { key: TimerMode; label: string }[] = [
  { key: 'work', label: '专注' },
  { key: 'shortBreak', label: '短休息' },
  { key: 'longBreak', label: '长休息' }
]

export default function ModeSelector({ mode, onModeChange, color }: Props) {
  return (
    <div className="mode-selector">
      {MODES.map(({ key, label }) => (
        <button
          key={key}
          className={`mode-btn ${mode === key ? 'active' : ''}`}
          onClick={() => onModeChange(key)}
          style={mode === key ? { background: color, color: 'white' } : {}}
        >
          {label}
        </button>
      ))}
      <style>{`
        .mode-selector {
          display: flex;
          justify-content: center;
          gap: 8px;
          background: #eee;
          padding: 4px;
          border-radius: 12px;
        }
        .mode-btn {
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: #7f8c8d;
          flex: 1;
        }
        .mode-btn.active {
          font-weight: 600;
        }
        .mode-btn:not(.active):hover {
          background: rgba(0,0,0,0.05);
        }
      `}</style>
    </div>
  )
}