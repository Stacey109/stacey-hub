import React from 'react'
import { PomodoroStats } from '../types'

interface Props {
  stats: PomodoroStats
}

export default function Stats({ stats }: Props) {
  const maxPomodoros = Math.max(...stats.weekRecords.map((r) => r.pomodorosCompleted), 1)

  return (
    <div className="stats-card">
      <h3>📊 统计</h3>
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-value">{stats.todayPomodoros}</span>
          <span className="stat-label">今日番茄</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{Math.floor(stats.todayWorkMinutes / 60)}h {stats.todayWorkMinutes % 60}m</span>
          <span className="stat-label">今日专注</span>
        </div>
      </div>

      <div className="week-chart">
        {stats.weekRecords.map((record) => {
          const dayLabel = new Date(record.date).toLocaleDateString('zh-CN', { weekday: 'short' })
          const height = record.pomodorosCompleted > 0 ? (record.pomodorosCompleted / maxPomodoros) * 100 : 4
          return (
            <div key={record.date} className="chart-bar-wrapper">
              <div className="chart-bar" style={{ height: `${height}%` }} title={`${record.pomodorosCompleted} 个番茄`} />
              <span className="chart-label">{dayLabel}</span>
            </div>
          )
        })}
      </div>

      <style>{`
        .stats-card {
          background: var(--bg-card);
          border-radius: var(--radius);
          padding: 20px;
          box-shadow: var(--shadow);
        }
        .stats-card h3 {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 16px;
          font-weight: 500;
        }
        .stats-summary {
          display: flex;
          gap: 24px;
          margin-bottom: 20px;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: var(--tomato);
        }
        .stat-label {
          font-size: 12px;
          color: var(--text-secondary);
        }
        .week-chart {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 80px;
          gap: 8px;
        }
        .chart-bar-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          gap: 6px;
        }
        .chart-bar {
          width: 100%;
          max-width: 28px;
          background: var(--tomato);
          border-radius: 4px 4px 0 0;
          min-height: 4px;
          transition: height 0.3s ease;
          margin-top: auto;
          opacity: 0.7;
        }
        .chart-bar-wrapper:hover .chart-bar {
          opacity: 1;
        }
        .chart-label {
          font-size: 11px;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  )
}