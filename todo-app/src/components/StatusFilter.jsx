import React from 'react';

const StatusFilter = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { label: 'Все задачи', value: 'all' },
    { label: 'Активные задачи', value: 'active' },
    { label: 'Завершенные задачи', value: 'completed' }
  ];

  return (
    <div className="filters">
      {filters.map(filter => (
        <button
          key={filter.value}
          className={`filter-btn ${currentFilter === filter.value ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default StatusFilter;