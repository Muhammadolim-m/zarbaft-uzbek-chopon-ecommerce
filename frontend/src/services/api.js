import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const isAdminPath =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
  const token = isAdminPath
    ? localStorage.getItem('zarbaft_admin_token')
    : localStorage.getItem('zarbaft_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
