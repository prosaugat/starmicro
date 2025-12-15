import axios from "axios";

const api = axios.create({
  baseURL: '/api', // Now uses Vite proxy
  withCredentials: true // Essential for cookies
});

// Request interceptor to ensure credentials are set
api.interceptors.request.use(config => {
  config.withCredentials = true;
  return config;
}, error => {
  return Promise.reject(error);
});

// Response interceptor for auth handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle forced logout from password update
    if (error.response?.data?.forceLogout) {
      // No localStorage needed - cookies are managed by browser
      window.location.href = "/admin/login";
      return Promise.reject(error);
    }
    
    // Standard 401 handling
    if (error.response?.status === 401) {
      // Clear any client-side auth state
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  }
);

export default api;