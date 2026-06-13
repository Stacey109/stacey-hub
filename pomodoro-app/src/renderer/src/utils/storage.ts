import { PomodoroSettings, DEFAULT_SETTINGS, DailyRecord } from '../types'

const SETTINGS_KEY = 'pomodoro-settings'
const RECORDS_KEY = 'pomodoro-records'

export function loadSettings(): PomodoroSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY)
    if (stored) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) }
    }
  } catch (e) {
    console.error('Failed to load settings:', e)
  }
  return DEFAULT_SETTINGS
}

export function saveSettings(settings: PomodoroSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch (e) {
    console.error('Failed to save settings:', e)
  }
}

function getDateStr(): string {
  return new Date().toISOString().slice(0, 10)
}

export function loadTodayRecord(): DailyRecord {
  const today = getDateStr()
  try {
    const stored = localStorage.getItem(RECORDS_KEY)
    if (stored) {
      const records: DailyRecord[] = JSON.parse(stored)
      const found = records.find((r) => r.date === today)
      if (found) return found
    }
  } catch (e) {
    console.error('Failed to load records:', e)
  }
  return { date: today, pomodorosCompleted: 0, totalWorkMinutes: 0 }
}

export function saveTodayRecord(record: DailyRecord): void {
  try {
    const stored = localStorage.getItem(RECORDS_KEY)
    const records: DailyRecord[] = stored ? JSON.parse(stored) : []
    const idx = records.findIndex((r) => r.date === record.date)
    if (idx >= 0) {
      records[idx] = record
    } else {
      records.push(record)
    }
    // Keep last 90 days
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - 90)
    const filtered = records.filter((r) => r.date >= cutoff.toISOString().slice(0, 10))
    localStorage.setItem(RECORDS_KEY, JSON.stringify(filtered))
  } catch (e) {
    console.error('Failed to save record:', e)
  }
}

export function getWeekRecords(): DailyRecord[] {
  const today = new Date()
  const records: DailyRecord[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    records.push({
      date: d.toISOString().slice(0, 10),
      pomodorosCompleted: 0,
      totalWorkMinutes: 0
    })
  }
  try {
    const stored = localStorage.getItem(RECORDS_KEY)
    if (stored) {
      const all: DailyRecord[] = JSON.parse(stored)
      const dateMap = new Map(all.map((r) => [r.date, r]))
      records.forEach((r) => {
        const saved = dateMap.get(r.date)
        if (saved) {
          r.pomodorosCompleted = saved.pomodorosCompleted
          r.totalWorkMinutes = saved.totalWorkMinutes
        }
      })
    }
  } catch (e) {
    console.error('Failed to load week records:', e)
  }
  return records
}