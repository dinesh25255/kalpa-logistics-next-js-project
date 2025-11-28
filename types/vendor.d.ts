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
