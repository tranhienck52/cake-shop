import api from "./axios";

// 🚀 Dán token Postman trực tiếp ở đây


// ✅ Set token cho tất cả request


// Lấy tất cả category
export const getAllCategories = async () => {
  const res = await api.get("/category/");
  return res.data;
};

// Tạo category mới
export const createCategory = async (category) => {
  const res = await api.post("/category/", category);
  return res.data;
};

// Cập nhật category theo id
export const updateCategory = async (id, category) => {
  const res = await api.put(`/category/${id}`, category);
  return res.data;
};

// Xóa category theo id
export const deleteCategory = async (id) => {
  const res = await api.delete(`/category/${id}`);
  return res.data;
};
