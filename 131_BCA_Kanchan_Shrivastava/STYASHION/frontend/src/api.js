import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" }
});

// Send the logged-in user's MongoDB ID instead of a JWT token.
api.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(localStorage.getItem("styashion-user") || "null");
    if (user?.id) config.headers["x-user-id"] = user.id;
  } catch {
    localStorage.removeItem("styashion-user");
  }
  return config;
});

export default api;
