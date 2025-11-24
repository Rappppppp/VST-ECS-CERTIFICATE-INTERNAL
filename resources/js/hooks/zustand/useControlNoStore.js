import { create } from "zustand";

export const useControlNoStore = create((set) => ({
  controlNo: null,
  setControlNo: (value) => set({ controlNo: value }),
}));
