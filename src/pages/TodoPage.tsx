import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import TodoStats from '@/components/TodoStats';
import styles from './TodoPage.module.css';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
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
    todos,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <CheckSquare size={32} color="var(--color-primary)" />
          </div>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organized and productive</p>
        </header>

        <TodoInput onAdd={addTodo} onToggleAll={toggleAll} hasItems={todos.length > 0} allCompleted={todos.length > 0 && activeCount === 0} />

        {todos.length > 0 && (
          <TodoStats activeCount={activeCount} completedCount={completedCount} total={todos.length} />
        )}

        {todos.length > 0 && (
          <TodoFilter filter={filter} onFilterChange={setFilter} />
        )}

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          filter={filter}
        />

        {completedCount > 0 && (
          <div className={styles.clearRow}>
            <button className={styles.clearBtn} onClick={clearCompleted}>
              Clear {completedCount} completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
