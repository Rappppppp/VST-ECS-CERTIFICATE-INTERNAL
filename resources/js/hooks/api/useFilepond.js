import { useState } from "react";
import api from "../api";

export const useFilepond = () => {
    const [loading, setLoading] = useState(false);

    const uploadFile = async (file) => {
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await api.post("/filepond", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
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
        loading,
        uploadFile,
    };
};
