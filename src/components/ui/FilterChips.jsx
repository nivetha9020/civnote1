import React from 'react';

export function FilterChips({ options, selected, onSelect }) {
  return (
    <div className="chips-scroll">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`chip ${selected === opt ? 'active' : ''}`}
          onClick={() => onSelect(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
export default FilterChips;
