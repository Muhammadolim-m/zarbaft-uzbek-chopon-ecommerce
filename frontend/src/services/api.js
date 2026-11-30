import axios from 'axios';
import { handleLocalFallback } from './localFallback';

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

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const isBackendMissing =
      !error.response ||
      error.code === 'ERR_NETWORK' ||
      status >= 500 ||
      (status === 404 && !Object.prototype.hasOwnProperty.call(error.response?.data || {}, 'success'));

    if (isBackendMissing && error.config && !error.config._retriedFallback) {
      error.config._retriedFallback = true;
      return handleLocalFallback(error.config);
    }

    return Promise.reject(error);
  }
);

export default api;
