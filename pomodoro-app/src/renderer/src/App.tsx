import { useState, useEffect, useCallback, useRef } from 'react'
import { TimerMode, PomodoroSettings, PomodoroStats } from './types'
import { loadSettings, saveSettings, loadTodayRecord, saveTodayRecord, getWeekRecords } from './utils/storage'
import Timer from './components/Timer'
import Controls from './components/Controls'
import ModeSelector from './components/ModeSelector'
import Stats from './components/Stats'
import Settings from './components/Settings'
import './styles/App.css'

// electronAPI exposed via preload

function getModeColor(mode: TimerMode): string {
  switch (mode) {
    case 'work':
      return '#e74c3c'
    case 'shortBreak':
      return '#3498db'
    case 'longBreak':
      return '#27ae60'
  }
}

function getModeLabel(mode: TimerMode): string {
  switch (mode) {
    case 'work':
      return '专注'
    case 'shortBreak':
      return '短休息'
    case 'longBreak':
      return '长休息'
  }
}

export default function App() {
  const [settings, setSettings] = useState<PomodoroSettings>(() => loadSettings())
  const [mode, setMode] = useState<TimerMode>('work')
  const [timeLeft, setTimeLeft] = useState(settings.workDuration * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [pomodorosCompleted, setPomodorosCompleted] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [stats, setStats] = useState<PomodoroStats>({ todayPomodoros: 0, todayWorkMinutes: 0, weekRecords: [] })

  const intervalRef = useRef<number | null>(null)

  const refreshStats = useCallback(() => {
    const today = loadTodayRecord()
    setStats({
      todayPomodoros: today.pomodorosCompleted,
      todayWorkMinutes: today.totalWorkMinutes,
      weekRecords: getWeekRecords()
    })
  }, [])

  useEffect(() => {
    refreshStats()
  }, [refreshStats])

  const notify = useCallback((title: string, body: string) => {
    if (window.electronAPI?.showNotification) {
      window.electronAPI.showNotification(title, body)
    }
  }, [])

  const handleModeChange = useCallback(
    (newMode: TimerMode) => {
      setMode(newMode)
      setIsRunning(false)
      const durations = {
        work: settings.workDuration,
        shortBreak: settings.shortBreakDuration,
        longBreak: settings.longBreakDuration
      }
      setTimeLeft(durations[newMode] * 60)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    },
    [settings]
  )

  const handleComplete = useCallback(() => {
    setIsRunning(false)
    if (mode === 'work') {
      const newCount = pomodorosCompleted + 1
      setPomodorosCompleted(newCount)
      const today = loadTodayRecord()
      today.pomodorosCompleted++
      today.totalWorkMinutes += settings.workDuration
      saveTodayRecord(today)
      refreshStats()
      notify('番茄完成! 🎉', `已完成 ${newCount} 个番茄钟`)

      const nextMode: TimerMode = newCount % settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak'
      const durations = { shortBreak: settings.shortBreakDuration, longBreak: settings.longBreakDuration }
      setMode(nextMode)
      setTimeLeft(durations[nextMode] * 60)
      if (settings.autoStartBreaks) setIsRunning(true)
    } else {
      notify('休息结束', '开始下一个番茄钟吧！')
      setMode('work')
      setTimeLeft(settings.workDuration * 60)
      if (settings.autoStartPomodoros) setIsRunning(true)
    }
  }, [mode, pomodorosCompleted, settings, notify, refreshStats])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            handleComplete()
            return 0
          }
          return t - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, handleComplete])

  const handleStartPause = useCallback(() => {
    setIsRunning((r) => !r)
  }, [])

  const handleReset = useCallback(() => {
    setIsRunning(false)
    const durations = { work: settings.workDuration, shortBreak: settings.shortBreakDuration, longBreak: settings.longBreakDuration }
    setTimeLeft(durations[mode] * 60)
  }, [mode, settings])

  const handleSaveSettings = useCallback((newSettings: PomodoroSettings) => {
    setSettings(newSettings)
    saveSettings(newSettings)
    const durations = { work: newSettings.workDuration, shortBreak: newSettings.shortBreakDuration, longBreak: newSettings.longBreakDuration }
    setTimeLeft(durations[mode] * 60)
    setShowSettings(false)
  }, [mode])

  const modeColor = getModeColor(mode)
  const modeLabel = getModeLabel(mode)
  const progress = (timeLeft / (mode === 'work' ? settings.workDuration * 60 : mode === 'shortBreak' ? settings.shortBreakDuration * 60 : settings.longBreakDuration * 60)) * 100

  return (
    <div className="app" style={{ '--mode-color': modeColor } as React.CSSProperties}>
      <header className="app-header">
        <h1>番茄钟</h1>
        <button className="settings-btn" onClick={() => setShowSettings(true)}>⚙️</button>
      </header>

      <ModeSelector mode={mode} onModeChange={handleModeChange} color={modeColor} />

      <Timer timeLeft={timeLeft} totalTime={mode === 'work' ? settings.workDuration * 60 : mode === 'shortBreak' ? settings.shortBreakDuration * 60 : settings.longBreakDuration * 60} progress={progress} color={modeColor} label={modeLabel} />

      <Controls isRunning={isRunning} onStartPause={handleStartPause} onReset={handleReset} />

      <Stats stats={stats} />

      {showSettings && <Settings settings={settings} onSave={handleSaveSettings} onClose={() => setShowSettings(false)} />}
    </div>
  )
}