import axios from 'axios';
import { ApiResponse, User, Product, Category, Order, Payment, Review, LoginRequest, RegisterRequest, SearchFilters } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (data: LoginRequest) => api.post<ApiResponse<{ token: string; user: User }>>('/auth/login', data),
  register: (data: RegisterRequest) => api.post<ApiResponse<User>>('/auth/register', data),
  getProfile: () => api.get<ApiResponse<User>>('/auth/profile'),
  updateProfile: (data: Partial<User>) => api.put<ApiResponse<User>>('/auth/profile', data),
};

// Products API
export const productsApi = {
  getProducts: (params?: SearchFilters & { page?: number; limit?: number }) => 
    api.get<ApiResponse<Product[]>>('/products', { params }),
  getProduct: (id: number) => api.get<ApiResponse<Product>>(`/products/${id}`),
  searchProducts: (query: string, params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Product[]>>('/products/search', { params: { q: query, ...params } }),
  getFeaturedProducts: (limit?: number) =>
    api.get<ApiResponse<Product[]>>('/products/featured', { params: { limit } }),
  getProductsByCategory: (categoryId: number, params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Product[]>>(`/products/category/${categoryId}`, { params }),
};

// Categories API
export const categoriesApi = {
  getCategories: () => api.get<ApiResponse<Category[]>>('/categories'),
  getCategory: (id: number) => api.get<ApiResponse<Category>>(`/categories/${id}`),
  getCategoryTree: () => api.get<ApiResponse<Category[]>>('/categories/tree'),
};

// Orders API
export const ordersApi = {
  getOrders: (params?: { page?: number; limit?: number; status?: string }) =>
    api.get<ApiResponse<Order[]>>('/orders', { params }),
  getOrder: (id: number) => api.get<ApiResponse<Order>>(`/orders/${id}`),
  getUserOrders: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Order[]>>('/orders/my-orders', { params }),
  createOrder: (data: any) => api.post<ApiResponse<Order>>('/orders', data),
  getOrderItems: (id: number) => api.get<ApiResponse<any[]>>(`/orders/${id}/items`),
  updateOrderStatus: (id: number, data: { status: string; trackingNumber?: string; estimatedDelivery?: string }) =>
    api.patch<ApiResponse<Order>>(`/orders/${id}/status`, data),
};

// Payments API
export const paymentsApi = {
  getPayments: (params?: { page?: number; limit?: number; status?: string }) =>
    api.get<ApiResponse<Payment[]>>('/payments', { params }),
  getPayment: (id: number) => api.get<ApiResponse<Payment>>(`/payments/${id}`),
  getUserPayments: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Payment[]>>('/payments/my-payments', { params }),
  createPayment: (data: any) => api.post<ApiResponse<Payment>>('/payments', data),
  updatePaymentStatus: (id: number, data: { status: string; gatewayResponse?: string; gatewayTransactionId?: string; notes?: string }) =>
    api.patch<ApiResponse<Payment>>(`/payments/${id}/status`, data),
};

// Reviews API
export const reviewsApi = {
  getReviews: (params?: { page?: number; limit?: number; productId?: number; rating?: number }) =>
    api.get<ApiResponse<Review[]>>('/reviews', { params }),
  getReview: (id: number) => api.get<ApiResponse<Review>>(`/reviews/${id}`),
  getProductReviews: (productId: number, params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Review[]>>(`/reviews/product/${productId}`, { params }),
  getUserReviews: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Review[]>>('/reviews/my-reviews', { params }),
  createReview: (data: { rating: number; comment?: string; productId: number }) =>
    api.post<ApiResponse<Review>>('/reviews', data),
  updateReview: (id: number, data: { rating?: number; comment?: string }) =>
    api.put<ApiResponse<Review>>(`/reviews/${id}`, data),
  deleteReview: (id: number) => api.delete<ApiResponse<void>>(`/reviews/${id}`),
};

export default api;
