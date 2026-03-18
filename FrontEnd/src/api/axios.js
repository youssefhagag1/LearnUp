import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});


api.interceptors.request.use((config) => {
  const token = Cookies.get("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    
    if (
      error.response?.status === 401 &&
      error.response?.data?.data?.action === "REFRESH_TOKEN" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const res = await api.get("/auth/refresh");

        const newToken = res.data.data.token;

        
        Cookies.set("token", newToken);

        
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        
        return api(originalRequest);
      } catch (refreshError) {
        Cookies.remove("token");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
