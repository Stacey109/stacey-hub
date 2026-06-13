export type Priority = 'high' | 'medium' | 'low';

export interface Todo {
  text: string;
  done: boolean;
  priority: Priority;
}

export type FilterType = 'all' | 'active' | 'done';

export const PRIORITY_COLORS: Record<Priority, string> = {
  high: '#ff3b30',
  medium: '#ff9500',
  low: '#34c759',
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};