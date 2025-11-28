/**
 * Product Color Interface
 */
export interface ProductColor {
  _id: string;
  name: string;
  hexValue: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Request Payloads
 */
export interface CreateProductColorRequest {
  name: string;
  hexValue: string;
}

export interface UpdateProductColorRequest {
  id: string;
  name?: string;
  hexValue?: string;
  isActive?: boolean;
}

export interface ToggleProductColorStatusRequest {
  id: string;
}
