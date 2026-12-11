import axios from "axios";


export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/refresh")
    ) {
      originalRequest._retry = true;

      try {
        await api.post("/api/v1/refresh");
        return api(originalRequest);
      } catch (err) {
        if (typeof window !== "undefined") {
          window.location.replace("/signin");
        }
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);