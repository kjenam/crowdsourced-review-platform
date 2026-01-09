import axios from 'axios';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const businessAPI = {
  getNearby: (lat, lng, radius) => api.get('/business/nearby', { params: { lat, lng, radius } }),
  getById: (id) => api.get(`/business/${id}`),
  getPhoto: (photoReference) => api.get(`/business/photo/${photoReference}`),
};

export const reviewAPI = {
  create: (data) => api.post('/reviews', data),
  getPending: () => api.get('/reviews/pending'),
  approve: (id) => api.patch(`/reviews/${id}/approve`),
  reject: (id) => api.patch(`/reviews/${id}/reject`),
};

export default api;
