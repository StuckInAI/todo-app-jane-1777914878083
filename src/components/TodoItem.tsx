import { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleEdit = () => {
    setEditValue(todo.text);
    setEditing(true);
  };

  const handleSave = () => {
    if (editValue.trim()) {
      onEdit(todo.id, editValue);
    }
    setEditing(false);
  };

  const handleCancel = () => {
    setEditValue(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      {editing ? (
        <div className={styles.editRow}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className={clsx(styles.iconBtn, styles.saveBtn)} onClick={handleSave} title="Save">
            <Check size={16} />
          </button>
          <button className={clsx(styles.iconBtn, styles.cancelBtn)} onClick={handleCancel} title="Cancel">
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className={styles.viewRow}>
          <button
            className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
            onClick={() => onToggle(todo.id)}
            title={todo.completed ? 'Mark active' : 'Mark complete'}
          >
            {todo.completed && <Check size={13} strokeWidth={3} />}
          </button>
          <span className={styles.text} onDoubleClick={handleEdit}>
            {todo.text}
          </span>
          <div className={styles.actions}>
            <button className={clsx(styles.iconBtn, styles.editBtn)} onClick={handleEdit} title="Edit">
              <Pencil size={15} />
            </button>
            <button className={clsx(styles.iconBtn, styles.deleteBtn)} onClick={() => onDelete(todo.id)} title="Delete">
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
