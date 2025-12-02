import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { vendorApi } from "../api/vendorApi";

/**
 * Vendor Profile State Interface
 * Stores essential vendor information for the authenticated vendor
 */
interface VendorProfileState {
  profile: {
    _id: string;
    name: string;
    personalInfo: {
      name: string;
      email: string;
      role: string;
      status: string;
    };
    status: string;
    coverImage?: string;
    shopLogo?: string;
  } | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Initial vendor profile state
 */
const initialState: VendorProfileState = {
  profile: null,
  isLoading: false,
  error: null,
};

/**
 * Vendor Slice
 * Manages vendor profile state with automatic updates from RTK Query
 */
const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    /**
     * Manually set vendor profile data
     */
    setVendorProfile: (
      state,
      action: PayloadAction<VendorProfileState["profile"]>
    ) => {
      state.profile = action.payload;
      state.error = null;
    },

    /**
     * Clear vendor profile data
     */
    clearVendorProfile: (state) => {
      state.profile = null;
      state.error = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    // Handle getVendorProfile query states
    builder
      .addMatcher(
        vendorApi.endpoints.getVendorProfile.matchPending,
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        vendorApi.endpoints.getVendorProfile.matchFulfilled,
        (state, action) => {
          state.isLoading = false;
          state.profile = {
            _id: action.payload.data._id,
            name: action.payload.data.name,
            personalInfo: action.payload.data.personalInfo,
            status: action.payload.data.status,
            coverImage: action.payload.data.coverImage,
            shopLogo: action.payload.data.shopLogo,
          };
          state.error = null;
        }
      )
      .addMatcher(
        vendorApi.endpoints.getVendorProfile.matchRejected,
        (state, action) => {
          state.isLoading = false;
          state.error =
            action.error.message || "Failed to fetch vendor profile";
        }
      );
  },
});

export const { setVendorProfile, clearVendorProfile } = vendorSlice.actions;

export default vendorSlice.reducer;
