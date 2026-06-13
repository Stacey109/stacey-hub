import { useState, useMemo } from 'react';
import type { FilterType } from './types/todo';
import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Filters } from './components/Filters';
import { TodoCounter } from './components/TodoCounter';
import './App.css';

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.done;
      if (filter === 'done') return todo.done;
      return true;
    });
  }, [todos, filter]);

  return (
    <div className="container">
      <h1>待办事项</h1>
      <TodoInput onAdd={addTodo} />
      <Filters filter={filter} onFilterChange={setFilter} />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
      <TodoCounter todos={todos} />
    </div>
  );
}