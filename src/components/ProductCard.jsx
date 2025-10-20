

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import {useAuth} from "../context/AuthContext";

export default function ProductCard({ product }) {
  const { userInfo } = useAuth();
  const { collectionSlug } = useParams();
  const { addCartItem } = useCart(); 

  const [selectedSize, setSelectedSize] = useState(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : null
  );
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    if (product.sizes.length > 0 && !selectedSize) {
      toast.warning("Vui lòng chọn size trước khi thêm vào giỏ hàng");
      return;
    }
    if (!userInfo) {
      toast.warning("Vui lòng đăng nhập để thêm vào giỏ hàng");
      return;
    }
    try {
      await addCartItem(
        product.id,
        selectedSize ? selectedSize.id : null,
        quantity
      );
      toast.success("Đã thêm vào giỏ hàng!");
    } catch (err) {
      toast.error("Thêm vào giỏ hàng thất bại!");
    }
  };

  useEffect(() => {
    setSelectedSize(
      product.sizes && product.sizes.length > 0 ? product.sizes[0] : null
    );
    setQuantity(1);
  }, [product]);

  const badgeClass =
    "text-xs font-semibold px-2 py-[2px] rounded leading-tight w-fit";

  const currentPrice = selectedSize?.price ?? product.price;
  const currentOriginalPrice =
    selectedSize?.originalPrice ?? product.originalPrice;

  return (
    <div className="w-full max-w-[300px] text-left">
      {/* Box ảnh */}
      <div className="relative w-full aspect-square bg-white border border-gray-300 rounded-xl p-4 shadow-sm hover:shadow-md transition">
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {product.isNew && (
            <span className={`bg-green-500 text-white ${badgeClass}`}>Mới</span>
          )}
          {currentOriginalPrice > currentPrice && (
            <span className={`bg-[#bfa58c] text-white ${badgeClass}`}>
              Giảm{" "}
              {Math.round(
                ((currentOriginalPrice - currentPrice) / currentOriginalPrice) *
                  100
              )}
              %
            </span>
          )}
          {product.quantity === 0 && (
            <span className={`bg-black text-white ${badgeClass}`}>
              Hết hàng
            </span>
          )}
        </div>

        <div className="h-full flex items-center justify-center">
          <Link
            key={product.name}
            to={`/danh-muc-san-pham/${collectionSlug}/${product.id}`}
          >
            <img
              src={product.image}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
            />
          </Link>
        </div>
      </div>

      {/* Nội dung */}
      <div className="mt-3 space-y-2">
        <h3 className="text-sm font-medium text-gray-800 cursor-pointer">
          <Link
            key={product.id}
            to={`/danh-muc-san-pham/${collectionSlug}/${product.id}`}
          >
            {product.name}
          </Link>
        </h3>

        <div className="text-sm">
          <span className="text-[#ca2026] font-semibold">
            {currentPrice.toLocaleString("vi-VN")}đ
          </span>{" "}
          {currentOriginalPrice && (
            <span className="line-through text-gray-400">
              {currentOriginalPrice.toLocaleString("vi-VN")}đ
            </span>
          )}
        </div>

        {/* Chọn size */}
        <div className="flex flex-wrap gap-2 mb-3 min-h-[32px]">
          {product.sizes && product.sizes.length > 0 ? (
            product.sizes.map((sizeObj) => (
              <button
                key={sizeObj.label}
                onClick={() => setSelectedSize(sizeObj)}
                className={`px-2 cursor-pointer py-[2px] text-xs border rounded-full ${
                  selectedSize?.label === sizeObj.label
                    ? "bg-black text-white"
                    : "bg-white text-gray-800 border-gray-300"
                }`}
              >
                {sizeObj.label}
              </button>
            ))
          ) : (
            <div className="h-[28px]"></div>
          )}
        </div>

        {/* Chọn số lượng */}
        <div className="flex items-center gap-1 mb-3">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-6 h-6 flex items-center justify-center border rounded text-xs hover:bg-gray-100 cursor-pointer"
          >
            -
          </button>
          <span className="w-6 text-center text-sm">{quantity}</span>
          <button
            onClick={() =>
              setQuantity((q) =>
                product.quantity ? Math.min(product.quantity, q + 1) : q + 1
              )
            }
            className="w-6 h-6 flex items-center justify-center border rounded text-xs hover:bg-gray-100 cursor-pointer"
          >
            +
          </button>
        </div>

        {product.quantity === 0 ? (
          <button
            disabled
            className="text-sm border border-gray-300 bg-gray-100 text-gray-400 py-1 px-4 rounded cursor-not-allowed"
          >
            Hết hàng
          </button>
        ) : (
          <button
            className="text-sm border border-black py-1 px-4 rounded hover:bg-black hover:text-white transition cursor-pointer"
            onClick={handleAddToCart}
          >
            Thêm vào giỏ hàng
          </button>
        )}
      </div>
    </div>
  );
}
