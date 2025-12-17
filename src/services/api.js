// src/services/api.js
import axios from "axios";

let authTokens = null;

const api = axios.create({
  baseURL: "/api",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Request interceptor: attach token
api.interceptors.request.use((config) => {
  if (authTokens?.accessToken) {
    config.headers.Authorization = `Bearer ${authTokens.accessToken}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
}, (error) => Promise.reject(error));

// Response interceptor: refresh token on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      if (authTokens?.refreshToken) {
        try {
          const res = await api.post("/auth/refresh", {
            refreshToken: authTokens.refreshToken
          });
          const newAccessToken = res.data.accessToken;
          authTokens = { ...authTokens, accessToken: newAccessToken };
          localStorage.setItem("adminTokens", JSON.stringify(authTokens));
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          logout();
          window.location.href = "/admin/login";
        }
      } else {
        logout();
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth management
export const setAuthTokens = (tokens) => {
  authTokens = tokens;
  localStorage.setItem("adminTokens", JSON.stringify(tokens));
};

export const logout = () => {
  authTokens = null;
  localStorage.removeItem("adminTokens");
};

// Restore on init
if (typeof window !== "undefined") {
  const saved = localStorage.getItem("adminTokens");
  if (saved) {
    try {
      authTokens = JSON.parse(saved);
    } catch (e) {
      localStorage.removeItem("adminTokens");
    }
  }
}

// 🆕 Dashboard APIs
export const getDashboardStats = () => api.get("/dashboard/stats").then(res => res.data);
export const getRecentActivity = () => api.get("/dashboard/activity").then(res => res.data);
export const getEmailActivity = () => api.get("/dashboard/email-activity").then(res => res.data);
export const getCurrentUser = () => api.get("/auth/me").then(res => res.data);

export default api;