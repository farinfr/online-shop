export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  parent?: Category;
  children?: Category[];
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  sold: number;
  images?: string[];
  specifications?: Record<string, any>;
  isActive: boolean;
  averageRating: number;
  reviewCount: number;
  sku?: string;
  brand?: string;
  weight?: string;
  dimensions?: string;
  categoryId: number;
  category?: Category;
  createdAt: string;
}

export interface Review {
  id: number;
  rating: number;
  comment?: string;
  isVerified: boolean;
  isApproved: boolean;
  productId: number;
  userId: number;
  user?: User;
  product?: Product;
  createdAt: string;
}

export interface Order {
  id: number;
  orderNumber: string;
  totalAmount: number;
  shippingCost: number;
  taxAmount: number;
  discountAmount: number;
  status: OrderStatus;
  notes?: string;
  shippingAddress?: string;
  billingAddress?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  userId: number;
  user?: User;
  orderItems?: OrderItem[];
  payments?: Payment[];
  createdAt: string;
}

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  totalPrice: number;
  orderId: number;
  productId: number;
  product?: Product;
  createdAt: string;
}

export interface Payment {
  id: number;
  transactionId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  gatewayResponse?: string;
  gatewayTransactionId?: string;
  notes?: string;
  orderId: number;
  order?: Order;
  createdAt: string;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
  CANCELLED = 'cancelled',
}

export enum PaymentMethod {
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  PAYPAL = 'paypal',
  BANK_TRANSFER = 'bank_transfer',
  CASH_ON_DELIVERY = 'cash_on_delivery',
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SearchFilters {
  category?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price' | 'name' | 'createdAt' | 'rating';
  sortOrder?: 'ASC' | 'DESC';
}
