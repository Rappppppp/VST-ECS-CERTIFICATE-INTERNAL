import { create } from "zustand";

export const usePdfUrlStore = create((set) => ({
    pdfUrl: null,
    setPdfUrl: (value) => set({ pdfUrl: value }),

    regenVersion: 0,
    bumpVersion: () =>
        set((state) => ({ regenVersion: state.regenVersion + 1 })),
}));
