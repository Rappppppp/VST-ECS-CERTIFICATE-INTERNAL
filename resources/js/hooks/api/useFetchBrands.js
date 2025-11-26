import { useState } from "react";
import api from "../api";

export const useFetchBrands = () => {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchBrands = async () => {
        try {
            setLoading(true);
            const res = await api.get("/brands");

            const brands = res?.data;
            if (!brands || res?.success !== true) throw new Error("Failed to fetch brands");

            setResult(brands);
        } catch (err) {
            const errorMessage =
                err?.response?.data?.message ||
                `Failed to fetch brands: ${err}`;

            console.error(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        fetchBrands,
        result,
        loading,
    };
};
