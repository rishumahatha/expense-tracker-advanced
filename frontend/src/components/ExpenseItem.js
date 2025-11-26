import React from 'react';

export default function ExpenseItem({ item, onEdit, onDelete }) {
  return (
    <div className="item">
      <div className="left">
        <div style={{fontWeight:600}}>{item.title} <span className="small">({item.category})</span></div>
        <div className="small">{item.date} • ₹{item.amount}</div>
        {item.notes && <div className="small">{item.notes}</div>}
      </div>
      <div className="actions">
        <button onClick={() => onEdit(item)} title="Edit">✏️</button>
        <button onClick={() => onDelete(item.id)} className="btn-danger" title="Delete">🗑️</button>
      </div>
    </div>
  );
}
