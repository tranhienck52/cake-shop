// import api from "./axios";

// // 🚀 Dán token Postman trực tiếp ở đây

// const API_URL = "/order";

// // Lấy danh sách đơn hàng có phân trang và sort
// export const getAllOrders = async (page = 0, size = 15, sort) => {
//   const params = { page, size };
//   if (sort) params.sort = sort; // sửa lỗi 'soft' -> 'sort'
//   try {
//     const res = await api.get(`${API_URL}/`, { params });
//     return res.data; // trả về object có content
//   } catch (err) {
//     throw new Error(err.response?.data?.message || "Lỗi lấy danh sách đơn hàng");
//   }
// };

// export const checkoutOrder = async (userId, payload) => {
//   const res = await api.post(`${API_URL}/checkout/${userId}`, payload);
//   return res.data;
// };
// // Tạo đơn hàng
// export const createOrder = (userId, order) =>
//   api.post(`${API_URL}/checkout/${userId}`, order)
//     .then(res => res.data)
//     .catch(err => {
//       throw new Error(err.response?.data?.message || "Lỗi tạo đơn hàng");
//     });

// // Cập nhật đơn hàng
// export const updateOrder = (id, order) =>
//   api.put(`${API_URL}/${id}`, order)
//     .then(res => res.data)
//     .catch(err => {
//       throw new Error(err.response?.data?.message || "Lỗi cập nhật đơn hàng");
//     });

// // Xóa đơn hàng
// export const deleteOrder = (id) =>
//   api.delete(`${API_URL}/${id}`)
//     .then(res => res.data)
//     .catch(err => {
//       throw new Error(err.response?.data?.message || "Lỗi xóa đơn hàng");
//     });

// // Lấy chi tiết đơn hàng theo ID
// export const getOrderDetails = (orderId) =>
//   api.get(`${API_URL}/${orderId}`)
//     .then(res => res.data)
//     .catch(err => {
//       throw new Error(err.response?.data?.message || "Lỗi lấy chi tiết đơn hàng");
//     });

// // Lọc đơn hàng
// export const filterOrders = (page = 0, size = 15, sort, status, orderDate, totalAmount) => {
//   const params = { page, size };
//   if (sort) params.sort = sort;
//   if (status) params.status = status;
//   if (orderDate) params.orderDate = orderDate; // format dd/MM/yyyy
//   if (totalAmount) params.totalAmount = totalAmount;

//   return api.get(`${API_URL}/filter`, { params })
//     .then(res => res.data)
//     .catch(err => {
//       throw new Error(err.response?.data?.message || "Lỗi lọc đơn hàng");
//     });
// };


// có thay đổi copy cả file
import api from "./axios";

// 🚀 Dán token Postman trực tiếp ở đây

const API_URL = "/order";

// Lấy danh sách đơn hàng có phân trang và sort
export const getAllOrders = async (page = 0, size = 15, sort) => {
  const params = { page, size };
  if (sort) params.sort = sort; // sửa lỗi 'soft' -> 'sort'
  try {
    const res = await api.get(`${API_URL}/`, { params });
    return res.data; // trả về object có content
  } catch (err) {
    throw new Error(err.response?.data?.message || "Lỗi lấy danh sách đơn hàng");
  }
};

export const checkoutOrder = async (userId, payload) => {
  const res = await api.post(`${API_URL}/checkout/${userId}`, payload);
  return res.data;
};
// Tạo đơn hàng
export const createOrder = (userId, order) =>
  api.post(`${API_URL}/checkout/${userId}`, order)
    .then(res => res.data)
    .catch(err => {
      throw new Error(err.response?.data?.message || "Lỗi tạo đơn hàng");
    });

// Cập nhật đơn hàng
export const updateOrder = (id, order) =>
  api.put(`${API_URL}/${id}`, order)
    .then(res => res.data)
    .catch(err => {
      throw new Error(err.response?.data?.message || "Lỗi cập nhật đơn hàng");
    });

// Xóa đơn hàng
export const deleteOrder = (id) =>
  api.delete(`${API_URL}/${id}`)
    .then(res => res.data)
    .catch(err => {
      throw new Error(err.response?.data?.message || "Lỗi xóa đơn hàng");
    });

// Lấy chi tiết đơn hàng theo ID
export const getOrderDetails = (orderId) =>
  api.get(`${API_URL}/${orderId}`)
    .then(res => res.data)
    .catch(err => {
      throw new Error(err.response?.data?.message || "Lỗi lấy chi tiết đơn hàng");
    });
// Lấy lịch sử đơn hàng của người dùng
export const getUserOrderHistory = async (userId, page = 0, size = 10) => {
  const params = { page, size };
  try {
    const res = await api.get(`${API_URL}/user/${userId}`, { params });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Lỗi lấy lịch sử đơn hàng");
  }
};
// Lọc đơn hàng
export const filterOrders = (page = 0, size = 15, sort, status, orderDate, totalAmount) => {
  const params = { page, size };
  if (sort) params.sort = sort;
  if (status) params.status = status;
  if (orderDate) params.orderDate = orderDate; // format dd/MM/yyyy
  if (totalAmount) params.totalAmount = totalAmount;

  return api.get(`${API_URL}/filter`, { params })
    .then(res => res.data)
    .catch(err => {
      throw new Error(err.response?.data?.message || "Lỗi lọc đơn hàng");
    });
};
