// src/services/api.js
import axios from "axios";

// Store token in memory (or use localStorage if you accept the security trade-off)
let authTokens = null;

const api = axios.create({
  baseURL: "/api", // Proxy via Vite → http://localhost:5000/api
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

// 🔄 Interceptor: attach token to every request
api.interceptors.request.use((config) => {
  if (authTokens?.accessToken) {
    config.headers.Authorization = `Bearer ${authTokens.accessToken}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// 🔄 Interceptor: handle 401 (unauthorized)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Try to refresh token
      if (authTokens?.refreshToken) {
        try {
          const res = await axios.post("/api/auth/refresh", {
            refreshToken: authTokens.refreshToken
          });

          const newAccessToken = res.data.accessToken;
          authTokens = {
            ...authTokens,
            accessToken: newAccessToken
          };

          // Retry original request
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return axios(originalRequest);
        } catch (refreshError) {
          // Refresh failed → log out
          logout();
          window.location.href = "/admin/login";
        }
      } else {
        // No refresh token → log out
        logout();
        window.location.href = "/admin/login";
      }
    }

    return Promise.reject(error);
  }
);

// ✅ Public method to set tokens after login
export const setAuthTokens = (tokens) => {
  authTokens = tokens;
};

// ✅ Public method to clear tokens on logout
export const logout = () => {
  authTokens = null;
  localStorage.removeItem("adminTokens"); // if you store in localStorage
};

// Optional: restore tokens from localStorage on app init
// (only if you choose to persist — not recommended for high-security apps)
const savedTokens = localStorage.getItem("adminTokens");
if (savedTokens) {
  try {
    authTokens = JSON.parse(savedTokens);
  } catch (e) {
    console.warn("Failed to parse saved tokens");
  }
}

export default api;