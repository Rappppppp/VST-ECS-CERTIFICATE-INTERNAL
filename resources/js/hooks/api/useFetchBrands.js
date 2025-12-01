import api from "../api";

/**
 * Fetch all brands from the API
 * @returns {Promise<Array>} Array of brands
 */
export const fetchBrandsApi = async () => {
  try {
    const res = await api.get("/brand");
    const data = res?.data?.data;

    if (!data || res?.data?.success !== true) {
      throw new Error("Failed to fetch brands");
    }

    return data;
  } catch (err) {
    const errorMessage =
      err?.response?.data?.message ||
      `Failed to fetch brands: ${err.message || err}`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }
};
