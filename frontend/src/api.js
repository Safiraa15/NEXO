import axios from "axios";

// ➜ tambahkan ini supaya bisa di-import di Docs.jsx
export const API_URL = "http://localhost:5000";

const API = axios.create({
  baseURL: `${API_URL}/api`,
});

// tambahin token JWT kalau ada
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;