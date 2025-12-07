export interface Vendor {
  id: string;
  name: string;
  logo: string;
  banner: string;
  rating: number;
  reviewCount: number;
  followers: number;
  productCount: number;
  isVerified: boolean;
  joinDate: string;
  description: string;
  businessInfo?: {
    address?: string;
    phone?: string;
    email?: string;
  };
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
  };
  policies?: {
    shipping?: string;
    returns?: string;
    warranty?: string;
    operatingHours?: string;
  };
}

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  vendorId: string;
  category: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number;
}

export interface Collection {
  id: string;
  name: string;
  image: string;
  productCount: number;
  vendorId: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  productName?: string;
  productImage?: string;
  helpful: number;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  image: string;
  discount: number;
  validUntil: string;
}
