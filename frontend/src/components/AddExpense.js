import React, { useState } from 'react';

const categories = ['Food','Transport','Shopping','Bills','Entertainment','Other'];

export default function AddExpense({ onAdd, editing, onCancel }) {
  const [form, setForm] = useState(editing || {
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().slice(0,10),
    notes: ''
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) {
      alert('Please add title, amount and date');
      return;
    }
    onAdd({ ...form, amount: Number(form.amount) });
    // reset only if not editing
    if (!editing) {
      setForm({ title: '', amount: '', category: 'Food', date: new Date().toISOString().slice(0,10), notes: '' });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title (e.g., Lunch)" />
      <input name="amount" value={form.amount} onChange={handleChange} placeholder="Amount (e.g., 250)" type="number" />
      <select name="category" value={form.category} onChange={handleChange}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input name="date" value={form.date} onChange={handleChange} type="date" />
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes (optional)"></textarea>
      <div style={{display:'flex', gap:10}}>
        <button type="submit" className="btn-primary">{editing ? 'Update' : 'Add Expense'}</button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
