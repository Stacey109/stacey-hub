import { useState, useEffect, useCallback } from 'react';
import type { Todo, Priority } from '../types/todo';

const STORAGE_KEY = 'todos_v1';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch {
        setTodos([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text: string, priority: Priority) => {
    setTodos(prev => [{ text, done: false, priority }, ...prev]);
  }, []);

  const toggleTodo = useCallback((index: number) => {
    setTodos(prev => {
      const newTodos = [...prev];
      newTodos[index] = { ...newTodos[index], done: !newTodos[index].done };
      return newTodos;
    });
  }, []);

  const deleteTodo = useCallback((index: number) => {
    setTodos(prev => prev.filter((_, i) => i !== index));
  }, []);

  return { todos, addTodo, toggleTodo, deleteTodo };
}