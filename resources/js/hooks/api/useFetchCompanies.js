import api from "../api";

/**
 * Fetch all company from the API
 * @returns {Promise<Array>} Array of company
 */
export const fetchCompanies = async () => {
  try {
    const res = await api.get("/company-list");
    const data = res?.data?.data;

    if (!data || res?.data?.success !== true) {
      throw new Error("Failed to fetch companies");
    }

    return data;
  } catch (err) {
    const errorMessage =
      err?.response?.data?.message ||
      `Failed to fetch companies: ${err.message || err}`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }
};
