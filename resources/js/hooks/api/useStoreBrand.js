import { useState } from "react";
import api from "../api";

export const useStoreBrand = () => {
    const [loading, setLoading] = useState(false);

    const storeBrand = async (name, filepondId) => {
        setLoading(true);

        try {
            const response = await api.post("/brand", {
                name,
                filepond_id: filepondId,
            }, {
                headers: {
                    "Accept": "application/json",
                },
            });

            return response.data;
        } catch (error) {
            console.error("File upload failed:", error);
            throw error; // let the caller handle it
        } finally {
            setLoading(false);
        }
    };

    return {
        storeBrand,
        loading,
    };
};
