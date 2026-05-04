import { useState, useCallback } from 'react';
import { Todo, FilterType } from '@/types';

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const stored = localStorage.getItem('todos');
      return stored ? (JSON.parse(stored) as Todo[]) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState<FilterType>('all');

  const saveTodos = useCallback((updated: Todo[]) => {
    setTodos(updated);
    try {
      localStorage.setItem('todos', JSON.stringify(updated));
    } catch {
      // ignore
    }
  }, []);

  const addTodo = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo: Todo = {
      id: generateId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos(prev => {
      const updated = [newTodo, ...prev];
      try { localStorage.setItem('todos', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      try { localStorage.setItem('todos', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => {
      const updated = prev.filter(t => t.id !== id);
      try { localStorage.setItem('todos', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
  }, []);

  const editTodo = useCallback((id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, text: trimmed } : t);
      try { localStorage.setItem('todos', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => {
      const updated = prev.filter(t => !t.completed);
      try { localStorage.setItem('todos', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setTodos(prev => {
      const allDone = prev.every(t => t.completed);
      const updated = prev.map(t => ({ ...t, completed: !allDone }));
      try { localStorage.setItem('todos', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
  }, []);

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return {
    todos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
    saveTodos,
  };
}
