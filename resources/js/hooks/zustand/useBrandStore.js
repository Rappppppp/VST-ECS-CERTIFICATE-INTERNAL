import { create } from "zustand";
import { fetchBrandsApi } from "../api/useFetchBrands";

export const useBrandStore = create((set, get) => ({
  brands: [],
  loading: false,
  error: null,

  fetchBrands: async () => {
    try {
      set({ loading: true, error: null });

      const data = await fetchBrandsApi();

      set({ brands: data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  reset: () => set({ brands: [], loading: false, error: null }),
}));
