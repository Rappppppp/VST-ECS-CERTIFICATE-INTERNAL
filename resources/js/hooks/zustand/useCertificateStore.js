import { create } from "zustand";

export const useCertificateStore = create((set, get) => ({
    formData: {
        name: "",
        address: "",
        brand_name: "",
        brand_id: "",
        brand_image: "",
        fromDate: "",
        toDate: "",
    },

    formErrors: {},

    setFormData: (field, value) => {
        set((state) => ({
            formData: { ...state.formData, [field]: value },
        }));

        // Validate single field
        get().validateField(field, value);

        // Validate cross-field conditions (dates)
        if (field === "fromDate" || field === "toDate") {
            get().validateDateRange();
        }
    },

    setFormErrors: (field, error) => {
        set((state) => ({
            formErrors: { ...state.formErrors, [field]: error },
        }));
    },

    validateField: (name, value) => {
        try {
            z.object({ [name]: CreateCertificateSchema.shape[name] }).parse({
                [name]: value,
            });

            set((state) => ({
                formErrors: { ...state.formErrors, [name]: null },
            }));
        } catch (err) {
            if (err && err?.errors?.length > 0) {
                set((state) => ({
                    formErrors: {
                        ...state.formErrors,
                        [name]: err.errors[0].message,
                    },
                }));
            } 
        }
    },

    // NEW — cross-field check
    validateDateRange: () => {
        const { fromDate, toDate } = get().formData;

        if (!fromDate || !toDate) return;

        if (new Date(toDate) <= new Date(fromDate)) {
            set((state) => ({
                formErrors: {
                    ...state.formErrors,
                    toDate: "To date must be after From date",
                },
            }));
        } else {
            // clear error if valid
            set((state) => ({
                formErrors: { ...state.formErrors, toDate: null },
            }));
        }
    },

    resetForm: () => {
        const { brand_id, brand_name, brand_image, fromDate, toDate } = get().formData;

        set({
            formData: {
                name: "",
                address: "",
                brand_id,
                brand_name,
                brand_image,
                fromDate,
                toDate,
            },
            formErrors: {},
        });
    },
}));
