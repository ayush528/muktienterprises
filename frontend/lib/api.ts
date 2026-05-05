import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export const fetchCategories = () => api.get('/categories').then((r) => r.data.data);
export const fetchProducts = (params?: Record<string, string | number | boolean | undefined>) =>
  api.get('/products', { params }).then((r) => r.data);
export const fetchProduct = (slug: string) => api.get(`/products/${slug}`).then((r) => r.data.data);
export const fetchFeatured = () => api.get('/featured').then((r) => r.data.data);
export const fetchSiteContent = () => api.get('/site-content').then((r) => r.data.data);
export const submitEnquiry = (data: Record<string, unknown>) => api.post('/enquiries', data).then((r) => r.data);
export const submitServiceRequest = (data: Record<string, unknown>) =>
  api.post('/service-requests', data).then((r) => r.data);
