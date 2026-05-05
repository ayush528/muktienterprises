import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

export interface AdminUser {
  id: number;
  username: string;
  email: string;
}

export interface LoginResult {
  token: string;
  admin: AdminUser;
}

export interface Stats {
  products: number;
  categories: number;
  enquiries: number;
  serviceRequests: number;
  newEnquiries: number;
  pendingRequests: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean | number;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  category_id: number | null;
  category_name?: string | null;
  category_slug?: string | null;
  description: string | null;
  price: number;
  stock: number;
  unit: string;
  brand: string | null;
  sku: string | null;
  image_url: string | null;
  is_featured: boolean | number;
  is_active: boolean | number;
  created_at?: string;
  updated_at?: string;
}

export interface Enquiry {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  subject: string | null;
  message: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  created_at: string;
  updated_at?: string;
}

export interface ServiceRequest {
  id: number;
  name: string;
  phone: string;
  service_type: string;
  address: string | null;
  message: string | null;
  preferred_time: string | null;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  created_at: string;
  updated_at?: string;
}

export interface FeaturedProduct {
  id: number;
  product_id: number;
  sort_order: number;
  name: string;
  slug: string;
  price: number;
  image_url: string | null;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

export type SiteContentMap = Record<string, string | Record<string, unknown> | null>;

export interface ImportError {
  row: number;
  error: string;
}

export interface ImportResult {
  total: number;
  success: number;
  failed: number;
  errors?: ImportError[];
}

export const adminApi = axios.create({ baseURL: API_BASE, timeout: 10000 });

adminApi.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window !== 'undefined') {
    const token = window.localStorage.getItem('mukti_admin_token');
    if (token) {
      if (typeof config.headers.set === 'function') {
        config.headers.set('Authorization', `Bearer ${token}`);
      } else {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  }
  return config;
});

adminApi.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      window.localStorage.removeItem('mukti_admin_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export const adminLogin = (data: { username: string; password: string }) =>
  adminApi.post<{ success: true; data: LoginResult }>('/auth/login', data).then((response) => response.data.data);
export const adminLogout = () => adminApi.post('/auth/logout');
export const adminMe = () =>
  adminApi.get<{ success: true; data: AdminUser }>('/auth/me').then((response) => response.data.data);

export const getStats = () =>
  adminApi.get<{ success: true; data: Stats }>('/admin/stats').then((response) => response.data.data);

export const getAdminCategories = () =>
  adminApi.get<{ success: true; data: Category[] }>('/admin/categories').then((response) => response.data.data);
export const createCategory = (data: Partial<Category>) =>
  adminApi.post<{ success: true; data: Category }>('/admin/categories', data).then((response) => response.data.data);
export const updateCategory = (id: number, data: Partial<Category>) =>
  adminApi.put<{ success: true; data: Category }>(`/admin/categories/${id}`, data).then((response) => response.data.data);
export const deleteCategory = (id: number) => adminApi.delete(`/admin/categories/${id}`);

export const getAdminProducts = (params?: Record<string, unknown>) =>
  adminApi.get<PaginatedResponse<Product>>('/admin/products', { params }).then((response) => response.data);
export const createProduct = (data: Partial<Product>) =>
  adminApi.post<{ success: true; data: Product }>('/admin/products', data).then((response) => response.data.data);
export const updateProduct = (id: number, data: Partial<Product>) =>
  adminApi.put<{ success: true; data: Product }>(`/admin/products/${id}`, data).then((response) => response.data.data);
export const deleteProduct = (id: number) => adminApi.delete(`/admin/products/${id}`);
export const importProducts = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return adminApi.post<{ success: true; data: ImportResult }>('/admin/products/import', formData).then((response) => response.data.data);
};

export const getEnquiries = (params?: Record<string, unknown>) =>
  adminApi.get<PaginatedResponse<Enquiry>>('/admin/enquiries', { params }).then((response) => response.data);
export const updateEnquiryStatus = (id: number, status: string) =>
  adminApi.patch<{ success: true; data: Enquiry }>(`/admin/enquiries/${id}/status`, { status }).then((response) => response.data.data);

export const getServiceRequests = (params?: Record<string, unknown>) =>
  adminApi.get<PaginatedResponse<ServiceRequest>>('/admin/service-requests', { params }).then((response) => response.data);
export const updateServiceRequestStatus = (id: number, status: string) =>
  adminApi.patch<{ success: true; data: ServiceRequest }>(`/admin/service-requests/${id}`, { status }).then((response) => response.data.data);

export const getSiteContent = () =>
  adminApi.get<{ success: true; data: SiteContentMap }>('/admin/site-content').then((response) => response.data.data);
export const updateSiteContent = (data: Record<string, string>) =>
  adminApi.put<{ success: true; data: unknown }>('/admin/site-content', data).then((response) => response.data.data);

export const getFeatured = () =>
  adminApi.get<{ success: true; data: FeaturedProduct[] }>('/admin/featured').then((response) => response.data.data);
export const addFeatured = (product_id: number) =>
  adminApi.post<{ success: true; data: FeaturedProduct }>('/admin/featured', { product_id }).then((response) => response.data.data);
export const removeFeatured = (id: number) => adminApi.delete(`/admin/featured/${id}`);
