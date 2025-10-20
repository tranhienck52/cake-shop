import api from "./axios";

const API_URL = "/cart";

// export const addToCart = async (userId, productId, productSizeId, quantity) => {
//   try {
//     const response = await axios.post(`${API_URL}/${userId}`, {
//       productId,
//       productSizeId,
//       quantity
//     });
//     return response.data;
//   } catch (err) {
//     console.error("Lỗi khi thêm vào giỏ hàng:", err);
//     throw err;
//   }
// };

// export const addToCart = async (productId, productSizeId, quantity) => {
//   return axios.post(API_URL, {
//     productId,
//     productSizeId,
//     quantity,
//   });
// };

// ✅ Thêm sản phẩm vào giỏ (cartId có thể null lần đầu)
export const addToCart = async (userId, productId, sizeId, quantity) => {
  try {
    const payload = {
      productId,
      productSizeId: sizeId,
      quantity,
    };
    const res = await api.post(`${API_URL}/${userId}`, payload);
    return res.data; // backend trả về Cart_DTO
  } catch (err) {
    console.error("Lỗi addToCart:", err);
    throw err;
  }
};



// ✅ Lấy giỏ hàng theo id
export const getCartById = async (id) => {
  const res = await api.get(`${API_URL}/by-id/${id}`);
  return res.data;
};

// ✅ Lấy giỏ hàng ACTIVE (nếu cần)
// export const getActiveCart = async () => {
//   const res = await api.get(`${API_URL}/active`);
//   return res.data;
// };