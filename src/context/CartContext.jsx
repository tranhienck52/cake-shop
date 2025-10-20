// import React, { createContext, useContext, useState, useEffect } from "react";
// import { getCartById, addToCart } from "../API/cartApi";
// import { updateCartDetail, removeCartDetail } from "../API/cartDetailsApi";
// import { toast } from "react-toastify";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState(null);
//   const [cartCount, setCartCount] = useState(0);

//   const userId = 1; // 👉 sau này thay bằng user login

//   // ✅ Lấy giỏ hàng từ API
//   const fetchCart = async (cartId = null) => {
//     try {
//       const id = cartId || userId; // nếu có newCartId thì dùng, không thì fallback userId
//       const data = await getCartById(id);
//       setCart(data);
//       console.log("Cart từ API:", data);
//     } catch (err) {
//       console.error("Lỗi fetch giỏ hàng:", err);
//     }
//   };

//   // ✅ Thêm sản phẩm
//   const addCartItem = async (productId, sizeId, quantity) => {
//     try {
//       await addToCart(productId, sizeId, quantity);
//       await fetchCart();
//     } catch (err) {
//       console.error("Lỗi thêm sản phẩm:", err);
//     }
//   };

//   // ✅ Cập nhật số lượng sản phẩm
//   const updateCartItem = async (detailId, newQuantity) => {
//     try {
//       await updateCartDetail(detailId, newQuantity);
//       await fetchCart();
//     } catch (err) {
//       console.error("Lỗi cập nhật số lượng:", err);
//     }
//   };

//   // ✅ Xóa sản phẩm
//   const removeCartItem = async (detailId) => {
//     try {
//       const res = await removeCartDetail(detailId);
//       await fetchCart();
//       toast.success(res); // "Đã xóa thành công"
//     } catch (err) {
//       toast.error("Xóa sản phẩm thất bại!");
//       console.error("Lỗi xoá sản phẩm:", err);
//     }
//   };

//   // ✅ Tính lại số lượng cartCount khi giỏ hàng thay đổi
//   useEffect(() => {
//     if (cart && cart.cartDetails) {
//       const total = cart.cartDetails.reduce(
//         (sum, item) => sum + (item.productQuantity || 0),
//         0
//       );
//       setCartCount(total);
//     } else {
//       setCartCount(0);
//     }
//   }, [cart]);

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   return (
//     <CartContext.Provider
//       value={{
//         cart,
//         cartCount,
//         fetchCart, // 👈 bây giờ fetchCart có thể gọi với cartId
//         addCartItem,
//         updateCartItem,
//         removeCartItem,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);

// context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { getCartById, addToCart } from "../api/cartApi";
import { updateCartDetail, removeCartDetail } from "../api/cartDetailsApi";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // const getStoredCartId = () => localStorage.getItem("cartId");
  const setCartId = (id) => id && localStorage.setItem("cartId", id);

 // ✅ Lấy giỏ hàng từ API theo userId
const fetchCart = async () => {
  try {
    setLoading(true);

    // Lấy thông tin user từ localStorage
    const storedUser = localStorage.getItem("userInfo");
    if (!storedUser) {
      setCart({ cartDetails: [] });
      return;
    }

    const user = JSON.parse(storedUser);
    const userId = user.id; // id người dùng đã đăng nhập

    // Gọi API backend để lấy giỏ hàng ACTIVE theo userId
    const data = await getCartById(userId); // endpoint backend: GET /cart/active/{userId}

    console.log("Kết quả từ API getCartById:", data);

    // Đảm bảo cartDetails luôn là mảng
    setCart({
      ...data,
      cartDetails: Array.isArray(data.cartDetails) ? data.cartDetails : [],
    });
  } catch (err) {
    console.error("Lỗi fetch giỏ hàng:", err);
    setCart({ cartDetails: [] });
  } finally {
    setLoading(false);
  }
};


  // ✅ Thêm sản phẩm vào giỏ
 const addCartItem = async (productId, sizeId, quantity) => {
  try {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) throw new Error("Chưa đăng nhập");

    const data = await addToCart(userInfo.id, productId, sizeId, quantity); // ✅ gửi userId
    console.log("Kết quả addToCart:", data);

    await fetchCart(); // lấy giỏ hàng mới nhất
  } catch (err) {
    console.error("Lỗi thêm sản phẩm:", err);
    toast.error("Không thể thêm sản phẩm vào giỏ!");
  }
};


  // ✅ Cập nhật số lượng sản phẩm
 const updateCartItem = async (detailId, newQuantity) => {
  try {
    await updateCartDetail(detailId, newQuantity);

    // Cập nhật trực tiếp state cart
    setCart((prev) => ({
      ...prev,
      cartDetails: prev.cartDetails.map((item) =>
        item.id === detailId
          ? { ...item, productQuantity: newQuantity }
          : item
      ),
    }));
  } catch (err) {
    console.error("Lỗi cập nhật số lượng:", err);
  }
};


  // ✅ Xóa sản phẩm
  const removeCartItem = async (detailId) => {
    try {
      const res = await removeCartDetail(detailId);
      await fetchCart();
      toast.success(res);
    } catch (err) {
      toast.error("Xóa sản phẩm thất bại!");
      console.error("Lỗi xoá sản phẩm:", err);
    }
  };

  // ✅ Xóa toàn bộ giỏ hàng (sau khi checkout)
  const clearCart = () => {
    setCart({ cartDetails: [] });
    setCartCount(0);
    localStorage.removeItem("cartId");
  };

  // ✅ Cập nhật cartCount khi giỏ hàng thay đổi
  useEffect(() => {
    if (cart && Array.isArray(cart.cartDetails)) {
      const total = cart.cartDetails.reduce(
        (sum, item) => sum + (item.productQuantity || 1),
        0
      );
      setCartCount(total);
    } else {
      setCartCount(0);
    }
  }, [cart]);

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        fetchCart,
        addCartItem,
        updateCartItem,
        removeCartItem,
        clearCart,
        setCart,
        setCartId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
