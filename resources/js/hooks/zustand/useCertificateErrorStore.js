import { create } from "zustand";

export const useCertificateErrorStore = create((set) => ({
  certError: null,
  setCertError: (value) => set({ certError: value }),
}));
