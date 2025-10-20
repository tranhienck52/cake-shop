// import api from "./axios";

// let token = null;

// export const setApiToken = (newToken) => {
//   token = newToken;
//   if (newToken) {
//     localStorage.setItem("token", newToken);
//   } else {
//     localStorage.removeItem("token");
//   }
// };

// const api = axios.create({
//   baseURL: "http://localhost:8080",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// api.interceptors.request.use(
//   (config) => {
//     if (!token) {
//       token = localStorage.getItem("token");
//     }
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.warn("Token hết hạn, cần đăng nhập lại!");
//       token = null;
//       localStorage.removeItem("token");
//       window.location.href = "/login";
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;
