import { Todo, FilterType } from '@/types';
import TodoItem from './TodoItem';
import styles from './TodoList.module.css';
import { ClipboardList } from 'lucide-react';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  filter: FilterType;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, filter }: TodoListProps) {
  if (todos.length === 0) {
    const emptyMessages: Record<FilterType, string> = {
      all: 'No todos yet. Add one above!',
      active: 'No active todos. Great job!',
      completed: 'No completed todos yet.',
    };
    return (
      <div className={styles.empty}>
        <ClipboardList size={40} color="var(--color-text-light)" />
        <p>{emptyMessages[filter]}</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
