import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

// interceptor tự động thêm token nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt") || sessionStorage.getItem("jwt");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export default api;
