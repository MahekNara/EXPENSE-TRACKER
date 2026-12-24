import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,   // sends the session cookie automatically
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
};

export const transactionAPI = {
  getAll: () => api.get('/transactions'),
  getStats: () => api.get('/transactions/stats'),
  add: (data) => api.post('/transactions', data),
  update: (id, data) => api.put(`/transactions/${id}`, data),
  delete: (id) => api.delete(`/transactions/${id}`),
};

export const categoryAPI = {
  getAll: () => api.get('/categories'),
  add: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export default api;
