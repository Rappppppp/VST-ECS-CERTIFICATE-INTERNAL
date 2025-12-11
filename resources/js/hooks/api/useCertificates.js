import { useState } from "react";
import api from "../api";

export const useFetchCertificates = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState(null); // store meta info

    const fetchCertificate = async (page = 1, search = "", options = {}) => {
        try {
            setLoading(true);

            let url = `/pdf?page=${page}`;
            if (search) url += `&search=${encodeURIComponent(search)}`;

            const res = await api.get(url);
            const paginatedData = res?.data;
            const certs = paginatedData?.data || [];
            setCertificates(certs);

            setPagination({
                currentPage: paginatedData?.meta?.current_page || 1,
                lastPage: paginatedData?.meta?.last_page || 1,
                perPage: paginatedData?.meta?.per_page || 10,
                total: paginatedData?.meta?.total || certs.length,
                links: paginatedData?.meta?.links || [],
            });

            return paginatedData; // return in case component needs it
        } catch (err) {
            if (err.name === "AbortError") {
                // Request was cancelled, silently ignore
                console.log("Fetch cancelled");
            }

            const errorMessage =
                err?.response?.data?.message ||
                `Failed to fetch certificate list: ${err}`;
            console.error(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        certificates,
        fetchCertificate,
        loading,
        setLoading,
        pagination,
    };
};
