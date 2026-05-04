import { FilterType } from '@/types';
import styles from './TodoFilter.module.css';
import clsx from 'clsx';

type TodoFilterProps = {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFilter({ filter, onFilterChange }: TodoFilterProps) {
  return (
    <div className={styles.filterBar}>
      {FILTERS.map(f => (
        <button
          key={f.value}
          className={clsx(styles.filterBtn, filter === f.value && styles.active)}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
