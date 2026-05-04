import { useState } from 'react';
import { Plus, ChevronsDown } from 'lucide-react';
import styles from './TodoInput.module.css';
import clsx from 'clsx';

type TodoInputProps = {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasItems: boolean;
  allCompleted: boolean;
};

export default function TodoInput({ onAdd, onToggleAll, hasItems, allCompleted }: TodoInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {hasItems && (
        <button
          type="button"
          className={clsx(styles.toggleAll, allCompleted && styles.toggleAllActive)}
          onClick={onToggleAll}
          title="Toggle all"
        >
          <ChevronsDown size={18} />
        </button>
      )}
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        autoFocus
      />
      <button
        type="submit"
        className={styles.addBtn}
        disabled={!value.trim()}
        title="Add todo"
      >
        <Plus size={20} />
      </button>
    </form>
  );
}
