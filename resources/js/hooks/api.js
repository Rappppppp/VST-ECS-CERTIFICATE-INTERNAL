import axios from "axios";

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL?.replace(/\/+$/, "") || "http://localhost:8000";

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    Accept: "application/json",
  },
//   withCredentials: true,
});


// let csrfFetched = false;

// // ✅ Make sure this one actually completes once
// async function ensureCsrfCookie() {
//   if (csrfFetched) return;

//   try {
//     await axios.get(`${BACKEND_URL}/sanctum/csrf-cookie`, {
//       withCredentials: true,
//     });
//     csrfFetched = true;
//   } catch (error) {
//     console.error("❌ Failed to get CSRF cookie:", error.message);
//   }
// }

// api.interceptors.request.use(async (config) => {
//   // only require CSRF for non-GET requests
//   if (config.method && config.method.toLowerCase() !== "get") {
//     await ensureCsrfCookie();
//   }

//   return config;
// });

export default api;
