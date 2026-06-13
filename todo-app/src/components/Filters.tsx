import type { FilterType } from '../types/todo';

interface FiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const FILTERS: { type: FilterType; label: string }[] = [
  { type: 'all', label: '全部' },
  { type: 'active', label: '未完成' },
  { type: 'done', label: '已完成' },
];

export function Filters({ filter, onFilterChange }: FiltersProps) {
  return (
    <div className="tabs">
      {FILTERS.map(({ type, label }) => (
        <button
          key={type}
          className={`tab ${filter === type ? 'active' : ''}`}
          onClick={() => onFilterChange(type)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}