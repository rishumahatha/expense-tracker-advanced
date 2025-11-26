import React, { useState } from 'react';

export default function Filters({ onFilter }) {
  const [category, setCategory] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  function apply() {
    onFilter({ category, startDate, endDate });
  }

  function clear() {
    setCategory('');
    setStartDate('');
    setEndDate('');
    onFilter({});
  }

  return (
    <div className="filters">
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Entertainment</option>
        <option>Other</option>
      </select>
      <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
      <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
      <button onClick={apply} className="btn-primary">Apply</button>
      <button onClick={clear}>Clear</button>
    </div>
  );
}
