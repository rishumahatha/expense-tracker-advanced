import React from 'react';
import ExpenseItem from './ExpenseItem';

export default function ExpenseList({ items, onEdit, onDelete }) {
  if (!items || items.length === 0) return <div className="small">No expenses yet</div>;

  return (
    <div className="list">
      {items.map(it => <ExpenseItem key={it.id} item={it} onEdit={onEdit} onDelete={onDelete} />)}
    </div>
  );
}
