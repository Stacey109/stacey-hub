import React, { useState } from 'react'
import { PomodoroSettings } from '../types'

interface Props {
  settings: PomodoroSettings
  onSave: (s: PomodoroSettings) => void
  onClose: () => void
}

export default function Settings({ settings, onSave, onClose }: Props) {
  const [form, setForm] = useState(settings)

  const handleChange = (key: keyof PomodoroSettings, value: number | boolean) => {
    setForm((f) => ({ ...f, [key]: value }))
  }

  const handleSave = () => {
    if (form.workDuration < 1 || form.shortBreakDuration < 1 || form.longBreakDuration < 1) {
      alert('时长不能小于1分钟')
      return
    }
    onSave(form)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>⚙️ 设置</h2>

        <div className="setting-group">
          <label>专注时长（分钟）</label>
          <input
            type="number"
            min="1"
            max="120"
            value={form.workDuration}
            onChange={(e) => handleChange('workDuration', Number(e.target.value))}
          />
        </div>

        <div className="setting-group">
          <label>短休息时长（分钟）</label>
          <input
            type="number"
            min="1"
            max="60"
            value={form.shortBreakDuration}
            onChange={(e) => handleChange('shortBreakDuration', Number(e.target.value))}
          />
        </div>

        <div className="setting-group">
          <label>长休息时长（分钟）</label>
          <input
            type="number"
            min="1"
            max="60"
            value={form.longBreakDuration}
            onChange={(e) => handleChange('longBreakDuration', Number(e.target.value))}
          />
        </div>

        <div className="setting-group">
          <label>长休息间隔（个番茄）</label>
          <input
            type="number"
            min="2"
            max="10"
            value={form.longBreakInterval}
            onChange={(e) => handleChange('longBreakInterval', Number(e.target.value))}
          />
        </div>

        <div className="setting-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={form.autoStartBreaks}
              onChange={(e) => handleChange('autoStartBreaks', e.target.checked)}
            />
            自动开始休息
          </label>
        </div>

        <div className="setting-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={form.autoStartPomodoros}
              onChange={(e) => handleChange('autoStartPomodoros', e.target.checked)}
            />
            自动开始下一个番茄
          </label>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>取消</button>
          <button className="btn-save" onClick={handleSave}>保存</button>
        </div>

        <style>{`
          .modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 100;
            padding: 20px;
          }
          .modal-content {
            background: white;
            border-radius: 16px;
            padding: 24px;
            width: 100%;
            max-width: 360px;
            box-shadow: 0 8px 40px rgba(0,0,0,0.15);
          }
          .modal-content h2 {
            font-size: 18px;
            margin-bottom: 20px;
            color: var(--text-primary);
          }
          .setting-group {
            margin-bottom: 16px;
          }
          .setting-group label {
            display: block;
            font-size: 13px;
            color: var(--text-secondary);
            margin-bottom: 6px;
          }
          .setting-group input[type="number"] {
            width: 100%;
            padding: 10px 12px;
            border: 2px solid #eee;
            border-radius: 8px;
            font-size: 16px;
            font-family: inherit;
            outline: none;
            transition: border-color 0.2s;
          }
          .setting-group input[type="number"]:focus {
            border-color: var(--tomato);
          }
          .checkbox-group label {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
          }
          .checkbox-group input[type="checkbox"] {
            width: 18px;
            height: 18px;
            accent-color: var(--tomato);
          }
          .modal-actions {
            display: flex;
            gap: 12px;
            margin-top: 24px;
          }
          .modal-actions button {
            flex: 1;
            padding: 12px;
            border-radius: 10px;
            font-size: 15px;
            font-weight: 600;
          }
          .btn-cancel {
            background: #eee;
            color: var(--text-secondary);
          }
          .btn-save {
            background: var(--tomato);
            color: white;
          }
          .btn-save:hover {
            background: var(--tomato-dark);
          }
        `}</style>
      </div>
    </div>
  )
}