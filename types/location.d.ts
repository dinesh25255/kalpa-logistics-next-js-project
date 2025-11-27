/**
 * Province Interface
 */
export interface Province {
  _id: string;
  title: string;
  code: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * District Interface
 */
export interface District {
  _id: string;
  title: string;
  provinceId: Province;
  createdAt: string;
  updatedAt: string;
}

/**
 * City Interface
 */
export interface City {
  _id: string;
  title: string;
  districtId: District;
  postalCode: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Request Payloads
 */
export interface CreateProvinceRequest {
  title: string;
  code: string;
}

export interface UpdateProvinceRequest extends CreateProvinceRequest {
  id: string;
}

export interface CreateDistrictRequest {
  title: string;
  provinceId: string;
}

export interface UpdateDistrictRequest extends CreateDistrictRequest {
  id: string;
}

export interface CreateCityRequest {
  title: string;
  districtId: string;
  postalCode: string;
}

export interface UpdateCityRequest extends CreateCityRequest {
  id: string;
}
