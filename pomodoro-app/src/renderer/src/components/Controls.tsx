import React from 'react'

interface Props {
  isRunning: boolean
  onStartPause: () => void
  onReset: () => void
}

export default function Controls({ isRunning, onStartPause, onReset }: Props) {
  return (
    <div className="controls">
      <button className="control-btn reset-btn" onClick={onReset}>
        ↺ 重置
      </button>
      <button
        className="control-btn main-btn"
        onClick={onStartPause}
        style={{ background: isRunning ? '#e74c3c' : '#27ae60' }}
      >
        {isRunning ? '⏸ 暂停' : '▶ 开始'}
      </button>

      <style>{`
        .controls {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
        }
        .control-btn {
          padding: 12px 24px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          color: white;
        }
        .reset-btn {
          background: #ecf0f1;
          color: #7f8c8d;
        }
        .reset-btn:hover {
          background: #dfe6e9;
        }
        .main-btn {
          min-width: 140px;
        }
        .main-btn:hover {
          filter: brightness(1.1);
        }
      `}</style>
    </div>
  )
}