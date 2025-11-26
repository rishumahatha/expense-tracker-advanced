import React from 'react';

export default function Total({ totals }) {
  if (!totals) return null;
  return (
    <div>
      <div className="total">Total Spent: ₹{totals.total || 0}</div>
      <div className="small">By Category:</div>
      <ul className="small">
        {Object.entries(totals.totalByCategory || {}).map(([k,v]) => <li key={k}>{k}: ₹{v}</li>)}
      </ul>
    </div>
  );
}
