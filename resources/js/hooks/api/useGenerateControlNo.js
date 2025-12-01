import { useState } from "react";
import api from "../api";

import { useControlNoStore } from '../zustand/useControlNoStore'

export const useGenControlNo = () => {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const { setControlNo } = useControlNoStore();

    const genControlNo = async (brandId) => {
        try {
            setLoading(true);
            const res = await api.post(
                "/pdf/generate-control-number",
                { brand_id: brandId },
                {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                        Accept: "application/json",
                    },
                }
            );

            const controlNo = res?.data?.data?.control_no;

            if (!controlNo) throw new Error("Missing control number");

            setResult(controlNo);
            setControlNo(controlNo);

            setLoading(false);
            return controlNo;
        } catch (err) {
            const errorMessage =
                err?.response?.data?.message ||
                `Failed to generate control number: ${err}`;

            console.error(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        genControlNo,
        result,
        loading,
    };
};
