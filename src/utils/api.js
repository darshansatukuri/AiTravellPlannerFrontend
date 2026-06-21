// Simple fetch wrapper with token injection
const API_BASE = import.meta.env.VITE_API_URL;

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

// Convenience methods
export const get = (endpoint) => apiFetch(endpoint, { method: 'GET' });
export const post = (endpoint, body) => apiFetch(endpoint, { method: 'POST', body: JSON.stringify(body) });
export const put = (endpoint, body) => apiFetch(endpoint, { method: 'PUT', body: JSON.stringify(body) });
export const del = (endpoint) => apiFetch(endpoint, { method: 'DELETE' });