import api from "./axios";

// 🚀 Dán token Postman trực tiếp ở đây

const API_URL = "/productsize";

export const getAllProductSizes = async () => {
  const res = await api.get(`${API_URL}/`);
  return res.data;
};

export const getProductSizeById = async (id) => {
  const res = await api.get(`${API_URL}/${id}`);
  return res.data;
};

export const getProductSizeByLabel = async (label) => {
  const res = await api.get(`${API_URL}/label`, { params: { label } });
  return res.data;
};

export const createProductSize = async (data) => {
  const res = await api.post(`${API_URL}/`, data);
  return res.data;
};

export const updateProductSize = async (id, data) => {
  const res = await api.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteProductSize = async (id) => {
  const res = await api.delete(`${API_URL}/${id}`);
  return res.data;
};
