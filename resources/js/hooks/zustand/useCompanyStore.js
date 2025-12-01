import { create } from "zustand";
import { fetchCompanies } from "../api/useFetchCompanies";

export const useCompanyStore = create((set, get) => ({
  companies: [],
  loading: false,
  error: null,

  fetchCompanies: async () => {
    try {
      set({ loading: true, error: null });

      const data = await fetchCompanies();
      set({ companies: data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // Append a new company (unique + sorted)
  addCompany: (newCompany) => {
    if (!newCompany || newCompany !== "string") return;

    const trimmed = newCompany.trim();
    const updated = [...get().companies, trimmed];

    // Remove duplicates + alpha sort
    const finalList = Array.from(new Set(updated)).sort((a, b) =>
      a.localeCompare(b)
    );

    set({ companies: finalList });
  },

  reset: () => set({ companies: [], loading: false, error: null }),
}));
