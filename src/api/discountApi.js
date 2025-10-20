// có thay đổi copy cả file
import api from "./axios";

const API_URL = "/discountcode";

export const getAllDiscounts = async () => {
  try {
    const res = await api.get(`${API_URL}/`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data || "Lỗi lấy danh sách mã giảm giá");
  }
};

export const applyDiscount = async (code) => {
  try {
    const res = await api.get(`${API_URL}/apply`, { params: { code } });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data || "Lỗi áp dụng mã giảm giá");
  }
};

export const createDiscount = async (discount) => {
  try {
    const res = await api.post(`${API_URL}/`, discount);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data || "Lỗi tạo mã giảm giá");
  }
};

export const updateDiscount = async (id, discount) => {
  try {
    const res = await api.put(`${API_URL}/${id}`, discount);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data || "Lỗi cập nhật mã giảm giá");
  }
};

export const deleteDiscount = async (id) => {
  try {
    const res = await api.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data || "Lỗi xóa mã giảm giá");
  }
};
