import { useState } from "react";
import api from "../api";

export const useFetchCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null); // store meta if needed

  const fetchCertificate = async (page = 1) => {
    try {
      setLoading(true);
      const res = await api.get(`/pdf?page=${page}`);

      const paginatedData = res?.data?.data;
      const certs = paginatedData?.data;

      if (!certs || certs.length === 0) throw new Error("Certificate list is empty");

      setCertificates(certs);
      setPagination({
        currentPage: paginatedData.current_page,
        lastPage: paginatedData.last_page,
        perPage: paginatedData.per_page,
        total: paginatedData.total,
      });
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message || `Failed to fetch certificate list: ${err}`;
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
    pagination,
  };
};
