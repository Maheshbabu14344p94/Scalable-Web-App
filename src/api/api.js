import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

const instance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

instance.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default {
  register: (data) => instance.post('/auth/register', data),
  login: (data) => instance.post('/auth/login', data),
  getProfile: () => instance.get('/profile'),
  updateProfile: (data) => instance.put('/profile', data),
  createNote: (data) => instance.post('/notes', data),
  getNotes: (params) => instance.get('/notes', { params }),
  getNote: (id) => instance.get(`/notes/${id}`),
  updateNote: (id, data) => instance.put(`/notes/${id}`, data),
  deleteNote: (id) => instance.delete(`/notes/${id}`)
};
