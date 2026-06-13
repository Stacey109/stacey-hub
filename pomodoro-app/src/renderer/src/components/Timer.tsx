import React from 'react'

interface Props {
  timeLeft: number
  totalTime: number
  progress: number
  color: string
  label: string
}

export default function Timer({ timeLeft, totalTime, progress, color, label }: Props) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const radius = 120
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress / 100)

  return (
    <div className="timer-container">
      <svg className="timer-ring" viewBox="0 0 280 280" width="280" height="280">
        <circle className="timer-ring-bg" cx="140" cy="140" r={radius} strokeWidth="8" />
        <circle
          className="timer-ring-progress"
          cx="140"
          cy="140"
          r={radius}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ stroke: color }}
        />
      </svg>
      <div className="timer-content">
        <span className="timer-label">{label}</span>
        <span className="timer-time" style={{ color }}>{display}</span>
      </div>

      <style>{`
        .timer-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 280px;
          height: 280px;
          margin: 0 auto;
        }
        .timer-ring {
          position: absolute;
          transform: rotate(-90deg);
        }
        .timer-ring-bg {
          fill: none;
          stroke: #eee;
        }
        .timer-ring-progress {
          fill: none;
          stroke-linecap: round;
          transition: stroke-dashoffset 0.5s ease;
        }
        .timer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          z-index: 1;
        }
        .timer-label {
          font-size: 14px;
          color: #999;
          font-weight: 500;
        }
        .timer-time {
          font-size: 56px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          letter-spacing: -2px;
        }
      `}</style>
    </div>
  )
}