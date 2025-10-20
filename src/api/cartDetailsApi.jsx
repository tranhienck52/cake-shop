import api from "./axios";

const API_URL = "/cartdetails";

export const updateCartDetail = async (id, productQuantity) => {
  const res = await api.put(`${API_URL}/${id}`, { productQuantity });
  return res.data;
};

export const removeCartDetail = async (id) => {
  try {
    const res = await api.delete(`${API_URL}/${id}`);
    return res.data; // "Đã xóa thành công"
  } catch (err) {
    console.error("Lỗi khi xoá sản phẩm:", err);
    throw err;
  }
};