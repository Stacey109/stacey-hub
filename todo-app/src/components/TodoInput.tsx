import { useState } from 'react';
import type { Priority } from '../types/todo';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '../types/todo';

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
  };

  return (
    <div className="input-section">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        placeholder="添加新待办..."
      />
      <div className="priority-selector">
        {(['high', 'medium', 'low'] as Priority[]).map(p => (
          <button
            key={p}
            type="button"
            className={`priority-btn ${priority === p ? 'active' : ''}`}
            style={{
              background: priority === p ? PRIORITY_COLORS[p] : 'transparent',
              borderColor: PRIORITY_COLORS[p],
              color: priority === p ? '#fff' : PRIORITY_COLORS[p],
            }}
            onClick={() => setPriority(p)}
          >
            {PRIORITY_LABELS[p]}
          </button>
        ))}
      </div>
      <button className="add-btn" onClick={handleSubmit}>添加</button>
    </div>
  );
}