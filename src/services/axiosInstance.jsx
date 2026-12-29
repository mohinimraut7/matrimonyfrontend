import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ✅ Add this interceptor
axiosInstance.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"]; // let axios set multipart + boundary automatically
  }
  // 🆕 login token प्रत्येक request सोबत
  const token = localStorage.getItem("token");
  if (token && !config.headers.Authorization) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 🆕 Plan नसेल / संपला असेल तर payment page
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.code === "PLAN_REQUIRED") {
      window.location.replace("/payment");
      return new Promise(() => {}); // redirect होईपर्यंत page loading दाखवते
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;