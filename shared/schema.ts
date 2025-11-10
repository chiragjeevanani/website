import { z } from "zod";

// Product Schema
export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

export const insertProductSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().min(0, "Price must be positive"),
  category: z.string().min(1, "Category is required"),
  stock: z.number().int().min(0, "Stock must be non-negative"),
  images: z.array(z.string()).min(1, "At least one image is required"),
});

export type InsertProduct = z.infer<typeof insertProductSchema>;

// Order Schema
export interface OrderItem {
  product: string;
  productTitle: string;
  productImage: string;
  qty: number;
  price: number;
}

export interface ShippingInfo {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

export interface Order {
  _id: string;
  orderId: string;
  user: string;
  items: OrderItem[];
  totalAmount: number;
  shipping: ShippingInfo;
  orderStatus: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  paymentStatus: 'Pending' | 'Completed';
  createdAt: Date;
}

export const shippingInfoSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  pincode: z.string().min(1, "Pincode is required"),
});

export const insertOrderSchema = z.object({
  items: z.array(z.object({
    product: z.string(),
    productTitle: z.string(),
    productImage: z.string(),
    qty: z.number().int().min(1),
    price: z.number().min(0),
  })).min(1, "Order must have at least one item"),
  shipping: shippingInfoSchema,
  totalAmount: z.number().min(0),
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;

// User Schema
export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  createdAt: Date;
}

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(1, "Password is required"),
});

export type RegisterUser = z.infer<typeof registerSchema>;
export type LoginUser = z.infer<typeof loginSchema>;

// Cart Item (frontend only)
export interface CartItem {
  product: string;
  title: string;
  image: string;
  price: number;
  qty: number;
  stock: number;
}

// Admin Dashboard Stats
export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrdersCount: number;
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  pages: number;
  total: number;
}

export interface ProductsResponse {
  products: Product[];
  meta: PaginationMeta;
}
