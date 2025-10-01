export interface AdminData {
    id: string;
    fullname: string;
    email: string;
    password: string;
    admin_reg_code: string;
    role: string;
    preferences: {
        email_notifications: boolean;
        order_notifications: boolean;
        low_stock_alerts: boolean;
        maintenance_mode: boolean;
    } | null;
    createdAt: string;
    updatedAt: string;

}

export interface Orders {
  id: string;
  product: Product;   // relation
  productId: string;
  totalPrice: number;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price?: number | null; // nullable in Prisma = optional or null
  originalPrice: number;
  imageUrl: string;
  brand: string;
  memory: string;
  storage: string;
  camera?: string | null;
  battery: string;
  operatingSystem?: string | null;
  display?: string | null;
  processor?: string | null;
  color: string[]; // Prisma supports array of strings
  instock: boolean;
  rating?: number[] | number; // default empty array
  numReviews?: number | null;
  orders?: Orders[]; // relation, define separately
  createdAt?: Date;
  updatedAt?: Date;
}
