import React, { useEffect, useState } from 'react';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import Filters from './components/Filters';
import Total from './components/Total';
import * as api from './services/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [totals, setTotals] = useState(null);
  const [filters, setFilters] = useState({});

  async function loadExpenses(params = {}) {
    try {
      const data = await api.getExpenses(params);
      setExpenses(data);
    } catch (err) {
      console.error(err);
      alert('Could not load expenses');
    }
  }

  async function loadTotals() {
    try {
      const t = await api.getTotals();
      setTotals(t);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadExpenses();
    loadTotals();
  }, []);

  async function handleAdd(payload) {
    try {
      if (editing) {
        await api.updateExpense(editing.id, payload);
        setEditing(null);
      } else {
        await api.addExpense(payload);
      }
      await loadExpenses(filters);
      await loadTotals();
    } catch (err) {
      console.error(err);
      alert('Failed to save expense');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.deleteExpense(id);
      await loadExpenses(filters);
      await loadTotals();
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  }

  function handleEdit(item) {
    setEditing(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCancelEdit() {
    setEditing(null);
  }

  function handleFilter(params) {
    setFilters(params);
    loadExpenses(params);
  }

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="row">
        <div className="col">
          <AddExpense onAdd={handleAdd} editing={editing} onCancel={handleCancelEdit} />
          <div style={{marginTop:20}}>
            <Total totals={totals} />
          </div>
        </div>
        <div className="col">
          <Filters onFilter={handleFilter} />
          <ExpenseList items={expenses} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}

export default App;
