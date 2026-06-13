import type { Todo } from '../types/todo';

interface TodoCounterProps {
  todos: Todo[];
}

export function TodoCounter({ todos }: TodoCounterProps) {
  if (todos.length === 0) return null;

  const doneCount = todos.filter(t => t.done).length;
  return (
    <div className="counter">
      已完成 {doneCount} / {todos.length}
    </div>
  );
}