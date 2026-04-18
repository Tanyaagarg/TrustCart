// src/utils/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tc_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);

// ─── Products ─────────────────────────────────────────────────────────────────
export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`);

// ─── Reviews ─────────────────────────────────────────────────────────────────
export const getReviews = (productId) => api.get(`/reviews/product/${productId}`);
export const submitReview = (data) => api.post('/reviews', data);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);

export default api;
