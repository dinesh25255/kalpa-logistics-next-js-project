/**
 * Category Interface
 */
export interface Category {
  _id: string;
  name: string;
  slug: string;
  parentId: string | null;
  path: string;
  description: string;
  active: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
  children?: Category[];
  products?: number; // Optional as it might be a virtual field or aggregation result
}

/**
 * Request Payloads
 */
export interface CreateCategoryRequest {
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
}

export interface UpdateCategoryRequest {
  id: string;
  name?: string;
  slug?: string;
  parentId?: string | null;
  description?: string;
  active?: boolean;
}

export interface ToggleCategoryStatusRequest {
  id: string;
}
