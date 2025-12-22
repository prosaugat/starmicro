// utils/urls.js
export const getMediaUrl = (path) => {
  if (!path) return '';
  const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;
  // Ensure no double slashes
  return `${baseUrl}${path.startsWith('/') ? path : '/' + path}`;
};