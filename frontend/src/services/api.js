import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:4001/api'
});

export async function fetchTransactions(params) {
  const res = await api.get('/transactions', { params });
  return res.data;
}
