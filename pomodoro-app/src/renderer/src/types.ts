export interface PomodoroSettings {
  workDuration: number // minutes
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number // after N pomodoros
  autoStartBreaks: boolean
  autoStartPomodoros: boolean
}

export const DEFAULT_SETTINGS: PomodoroSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false
}

export type TimerMode = 'work' | 'shortBreak' | 'longBreak'

export interface PomodoroState {
  mode: TimerMode
  timeLeft: number // seconds
  isRunning: boolean
  pomodorosCompleted: number
  currentStreak: number
}

export interface DailyRecord {
  date: string // YYYY-MM-DD
  pomodorosCompleted: number
  totalWorkMinutes: number
}

export interface PomodoroStats {
  todayPomodoros: number
  todayWorkMinutes: number
  weekRecords: DailyRecord[]
}