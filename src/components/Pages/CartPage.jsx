import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const CartPage = () => {
  const { cart, loading, updateCartItem, removeCartItem } = useCart();

  if (loading) {
    return <h3 className="text-center mt-32">Đang tải giỏ hàng...</h3>;
  }

  if (!cart || !Array.isArray(cart.cartDetails) || cart.cartDetails.length === 0) {
    return (
      <h3 className="text-center mt-32 text-2xl font-semibold">
        Không có sản phẩm
      </h3>
    );
  }

  // Cập nhật số lượng
  const handleUpdateQuantity = async (cartDetailId, type, currentQuantity) => {
    const newQuantity = type === "increase" ? currentQuantity + 1 : Math.max(1, currentQuantity - 1);

    // Gọi API và cập nhật state
    try {
      await updateCartItem(cartDetailId, newQuantity);
      // updateCartItem trong context nên sẽ tự render lại UI
    } catch (error) {
      console.error("Lỗi khi cập nhật số lượng:", error);
    }
  };

  // Xóa sản phẩm
  const handleRemoveItem = async (cartDetailId) => {
    try {
      await removeCartItem(cartDetailId);
      // removeCartItem trong context sẽ tự render lại UI
    } catch (error) {
      console.error("Lỗi khi xóa sản phẩm:", error);
    }
  };

  // Tính subtotal
  const subtotal = cart.cartDetails.reduce((acc, item) => {
    const unitPromo =
      item.productSize?.promotionalPrice ??
      item.product?.promotionalPrice ??
      (item.promotionalPrice && item.productQuantity
        ? item.promotionalPrice / item.productQuantity
        : 0);
    return acc + unitPromo * (item.productQuantity || 0);
  }, 0);

  return (
    <div className="max-w-7xl mx-auto mt-32 mb-20">
      {/* Breadcrumb */}
      <nav className="text-gray-600 text-sm mb-6">
        <ol className="flex space-x-2">
          <li>
            <Link to="/" className="hover:text-[#9c5136]">
              Trang chủ
            </Link>
          </li>
          <li>/</li>
          <li>Giỏ hàng</li>
        </ol>
      </nav>

      <h1 className="text-4xl font-bold mb-10 text-center">Giỏ hàng</h1>

      {/* Bảng sản phẩm */}
      <table className="w-full mb-6">
        <thead>
          <tr className="text-left border-b bg-gray-100">
            <th className="p-3">Sản phẩm</th>
            <th className="p-3">Size</th>
            <th className="p-3">Giá gốc</th>
            <th className="p-3">Giá KM</th>
            <th className="p-3">Số lượng</th>
            <th className="p-3">Tổng cộng</th>
          </tr>
        </thead>
        <tbody>
          {cart.cartDetails.map((item) => {
            const unitOriginal =
              item.productSize?.originalPrice ??
              item.product?.originalPrice ??
              (item.originalPrice && item.productQuantity
                ? item.originalPrice / item.productQuantity
                : 1);

            const unitPromo =
              item.productSize?.promotionalPrice ??
              item.product?.promotionalPrice ??
              (item.promotionalPrice && item.productQuantity
                ? item.promotionalPrice / item.productQuantity
                : 1);

            const quantity = item.productQuantity || 1;
            const lineTotal = unitPromo * quantity;

            return (
              <tr key={item.id} className="border-b">
                <td className="p-3 font-semibold">{item.product?.productname ?? "Sản phẩm"}</td>
                <td className="p-3">{item.productSize?.label ?? "-"}</td>
                <td className="p-3">{Number(unitOriginal).toLocaleString("vi-VN")}đ</td>
                <td className="p-3 text-red-600 font-semibold">{Number(unitPromo).toLocaleString("vi-VN")}đ</td>
                <td className="p-3">
                  <div className="flex items-center border rounded w-max">
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(item.id, "decrease", quantity)}
                      className="px-2 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 w-8 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(item.id, "increase", quantity)}
                      className="px-2 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="p-3 font-bold">
                  {Number(lineTotal).toLocaleString("vi-VN")}đ
                  <div>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-sm text-red-500 underline cursor-pointer"
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Tổng tiền + nút thanh toán */}
      <div className="text-right">
        <p className="mb-2">
          Tổng tiền: <span className="font-bold">{subtotal.toLocaleString("vi-VN")}đ</span>
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Giảm giá và phí vận chuyển được tính khi thanh toán
        </p>

        {/* Thanh tiến trình freeship */}
        <div className="w-full bg-gray-200 h-1 rounded mb-2">
          <div
            className="bg-orange-500 h-1 rounded"
            style={{ width: `${Math.min((subtotal / 500000) * 100, 100)}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Mua thêm {500000 - subtotal}đ để được miễn phí vận chuyển
        </p>

        <Link to="/thanh-toan">
          <button className="bg-black text-white px-6 py-3 rounded-full cursor-pointer hover:bg-gray-800 transition">
            Thanh toán
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
