import type { Todo } from '../types/todo';
import { PRIORITY_COLORS } from '../types/todo';
import { escapeHtml } from '../utils/escapeHtml';

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={`todo-item ${todo.done ? 'completed' : ''}`}>
      <div
        className="priority-dot"
        style={{ background: PRIORITY_COLORS[todo.priority] }}
        title={`优先级: ${todo.priority}`}
      />
      <div
        className={`checkbox ${todo.done ? 'checked' : ''}`}
        onClick={onToggle}
      />
      <span className="todo-text">{escapeHtml(todo.text)}</span>
      <button className="delete-btn" onClick={onDelete}>×</button>
    </li>
  );
}