const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_PATH = path.join(__dirname, 'data', 'expenses.json');

app.use(cors());
app.use(express.json());

// helper: read data
function readData() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    // if file not found, return empty
    return [];
  }
}

// helper: write data
function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

// GET all expenses (optionally supports query params)
app.get('/api/expenses', (req, res) => {
  const { category, startDate, endDate } = req.query;
  let expenses = readData();

  if (category) {
    expenses = expenses.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }
  if (startDate) {
    expenses = expenses.filter(e => new Date(e.date) >= new Date(startDate));
  }
  if (endDate) {
    expenses = expenses.filter(e => new Date(e.date) <= new Date(endDate));
  }

  // sort by date desc
  expenses.sort((a,b) => new Date(b.date) - new Date(a.date));

  res.json(expenses);
});

// GET totals (total, totalByCategory, monthly totals optional)
app.get('/api/expenses/totals', (req, res) => {
  const expenses = readData();
  const total = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  const totalByCategory = expenses.reduce((obj, e) => {
    const cat = e.category || 'Uncategorized';
    obj[cat] = (obj[cat] || 0) + Number(e.amount || 0);
    return obj;
  }, {});

  // monthly totals (YYYY-MM)
  const monthly = expenses.reduce((obj, e) => {
    const m = new Date(e.date).toISOString().slice(0,7);
    obj[m] = (obj[m] || 0) + Number(e.amount || 0);
    return obj;
  }, {});

  res.json({ total, totalByCategory, monthly });
});

// POST add expense
app.post('/api/expenses', (req, res) => {
  const { title, amount, category, date, notes } = req.body;
  if (!title || !amount || !date) {
    return res.status(400).json({ error: 'title, amount and date are required' });
  }

  const expenses = readData();
  const newExpense = {
    id: uuidv4(),
    title,
    amount: Number(amount),
    category: category || 'Uncategorized',
    date,
    notes: notes || ''
  };

  expenses.push(newExpense);
  writeData(expenses);

  res.status(201).json(newExpense);
});

// PUT update expense
app.put('/api/expenses/:id', (req, res) => {
  const id = req.params.id;
  const { title, amount, category, date, notes } = req.body;

  const expenses = readData();
  const idx = expenses.findIndex(e => e.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Expense not found' });

  const updated = {
    ...expenses[idx],
    title: title !== undefined ? title : expenses[idx].title,
    amount: amount !== undefined ? Number(amount) : expenses[idx].amount,
    category: category !== undefined ? category : expenses[idx].category,
    date: date !== undefined ? date : expenses[idx].date,
    notes: notes !== undefined ? notes : expenses[idx].notes
  };

  expenses[idx] = updated;
  writeData(expenses);
  res.json(updated);
});

// DELETE expense
app.delete('/api/expenses/:id', (req, res) => {
  const id = req.params.id;
  let expenses = readData();
  const initialLen = expenses.length;
  expenses = expenses.filter(e => e.id !== id);
  if (expenses.length === initialLen) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  writeData(expenses);
  res.json({ success: true });
});

// fallback
app.get('/', (req, res) => {
  res.send('Expense Tracker Backend Running');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
