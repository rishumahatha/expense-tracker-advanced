import axios from 'axios';
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function getExpenses(params) {
  const res = await axios.get(`${BASE}/expenses`, { params });
  return res.data;
}

export async function getTotals() {
  const res = await axios.get(`${BASE}/expenses/totals`);
  return res.data;
}

export async function addExpense(payload) {
  const res = await axios.post(`${BASE}/expenses`, payload);
  return res.data;
}

export async function updateExpense(id, payload) {
  const res = await axios.put(`${BASE}/expenses/${id}`, payload);
  return res.data;
}

export async function deleteExpense(id) {
  const res = await axios.delete(`${BASE}/expenses/${id}`);
  return res.data;
}
