export interface VendorRegistrationResponse {
  statusCode: number;
  data: any;
  message: string;
  success: boolean;
}

// Note: The actual request is sent as FormData, but this interface describes the structure
// of the data before it's converted to FormData, or the JSON parts.
export interface VendorRegistrationData {
  name: string;
  slug: string;
  shopDescription: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  businessInfo: {
    registrationNumber: string;
    taxId: string;
  };
  provinceId: string;
  districtId: string;
  cityId: string;
  fullAddress: string;
  shopEstablishedDate: string; // ISO Date string
  shopCategoryId: string;
  socialLinks?: {
    facebook?: string;
    tiktok?: string;
    instagram?: string;
    youtube?: string;
  };
  settings?: {
    commissionRate?: number;
  };
  kyc: {
    type: string;
    status: string;
    // file is handled separately in FormData
  }[];
}

// Vendor Status Enum
export type VendorStatus =
  | "pending"
  | "active"
  | "suspended"
  | "rejected"
  | "deactivated";

// Location interfaces for populated data
export interface PopulatedLocation {
  _id: string;
  title: string;
  slug: string;
}

// KYC Document interface
export interface KYCDocument {
  type: string;
  status: string;
  url?: string; // Changed from file to url based on new response
  _id: string;
}

// Vendor entity from list/detail endpoints
export interface Vendor {
  remark?: string;
  _id: string;
  personalInfo: {
    name: string;
    email: string;
    role: string;
    status: string;
  };
  name: string;
  slug: string;
  shopDescription: string;
  shopLogo?: string;
  coverImage?: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  businessInfo: {
    registrationNumber: string;
    taxId: string;
  };
  provinceName: string;
  districtName: string;
  cityName: string;
  fullAddress: string;
  shopEstablishedDate: string;
  shopCategoryId?: string | { _id: string; name: string; slug: string };
  socialLinks?: {
    facebook?: string;
    tiktok?: string;
    instagram?: string;
    youtube?: string;
  };
  settings: {
    commissionRate?: number;
  };
  kyc: KYCDocument[];
  status: VendorStatus;
  createdAt: string;
  updatedAt: string;
  createdBy?: {
    name: string;
    email: string;
    role: string;
  };
}

// Populated user for vendor profile
export interface PopulatedUser {
  _id: string;
  name: string;
  email: string;
  status: string;
  walletBalance: number;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

// Response for GET /vendors (list)
export interface VendorListResponse {
  statusCode: number;
  data: {
    vendors: Vendor[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
  success: boolean;
}

// Response for GET /vendors/:id (profile)
export interface VendorProfileResponse {
  statusCode: number;
  data: Vendor;
  message: string;
  success: boolean;
}

// Request for PATCH /vendors/:id/status
export interface VendorStatusUpdateRequest {
  status: VendorStatus;
  remark: string;
}

// Response for status update
export interface VendorStatusUpdateResponse {
  statusCode: number;
  data: Vendor;
  message: string;
  success: boolean;
}

// Response for DELETE /vendors/:id
export interface VendorDeleteResponse {
  statusCode: number;
  data: null;
  message: string;
  success: boolean;
}
