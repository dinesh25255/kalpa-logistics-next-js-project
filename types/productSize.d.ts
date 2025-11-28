/**
 * Product Size Interface
 */
export interface ProductSize {
  _id: string;
  title: string;
  categoryId: {
    _id: string;
    name: string;
    slug: string;
  };
  standard: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Request Payloads
 */
export interface CreateProductSizeRequest {
  title: string;
  categoryId: {
    _id: string;
    name: string;
    slug: string;
  };
  standard: string;
}

export interface UpdateProductSizeRequest {
  id: string;
  title?: string;
  categoryId?: string;
  standard?: string;
  isActive?: boolean;
}

export interface ToggleProductSizeStatusRequest {
  id: string;
}
