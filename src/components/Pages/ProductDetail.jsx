import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../../api/productApi";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext"; 
import {useAuth} from "../../context/AuthContext";

export default function ProductDetail() {
  const { userInfo } = useAuth();
  const { collectionSlug, productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);

  const { addCartItem } = useCart(); // ✅ lấy hàm từ context

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(productId);
        const formatted = {
          id: data.id,
          name: data.productname,
          image: data.img,
          price: data.promotionalPrice,
          originalPrice: data.originalPrice,
          categoryName: data.category?.categoryName,
          description: data.description || "",
          sizes:
            data.productSizes?.map((s) => ({
              id: s.id,
              label: s.label,
              price: s.promotionalPrice,
              originalPrice: s.originalPrice,
              quantity: s.quantity,
            })) || [],
        };
        setProduct(formatted);
        setSelectedSize(formatted.sizes.length > 0 ? formatted.sizes[0] : null);
      } catch (err) {
        console.error("Lỗi khi fetch product:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId, collectionSlug]);

  if (loading)
    return <p className="p-8 text-center mt-34">Đang tải sản phẩm...</p>;
  if (!product)
    return <p className="p-8 text-center mt-34">Không tìm thấy sản phẩm</p>;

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
      toast.success("🛒 Đã thêm vào giỏ hàng!");
    } catch (err) {
      toast.error("❌ Thêm vào giỏ hàng thất bại!");
    }
  };

  // Tính % giảm giá
  const discountPercent = (original, promo) =>
    original && promo ? Math.round(((original - promo) / original) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto mt-34 grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
      {/* Breadcrumb */}
      <nav className="text-gray-600 text-sm col-span-2">
        <ol className="flex space-x-2">
          <li>
            <Link to="/" className="hover:text-[#9c5136]">
              Trang chủ
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/danh-muc-san-pham" className="hover:text-[#9c5136]">
              Danh mục sản phẩm
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link
              to={`/danh-muc-san-pham/${collectionSlug}`}
              className="hover:text-[#9c5136]"
            >
              {product.categoryName}
            </Link>
          </li>
          <li>/</li>
          <li>{product.name}</li>
        </ol>
      </nav>

      {/* Image */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          className="rounded-lg shadow-md w-full"
        />
      </div>

      {/* Info */}
      <div>
        <h3 className="text-sm text-gray-500 capitalize mb-1">
          {product.categoryName}
        </h3>
        <h1 className="text-2xl font-semibold text-gray-900 mb-3">
          {product.name}
        </h1>

        {/* Price */}
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-red-100 text-red-600 px-2 py-1 text-xs font-semibold rounded">
            Giảm{" "}
            {selectedSize
              ? discountPercent(selectedSize.originalPrice, selectedSize.price)
              : discountPercent(product.originalPrice, product.price)}
            %
          </span>
          <span className="text-gray-400 line-through">
            {selectedSize
              ? `${selectedSize.originalPrice.toLocaleString("vi-VN")}đ`
              : `${product.originalPrice.toLocaleString("vi-VN")}đ`}
          </span>
          <span className="text-red-600 font-bold text-lg">
            {selectedSize
              ? `${selectedSize.price.toLocaleString("vi-VN")}đ`
              : `${product.price.toLocaleString("vi-VN")}đ`}
          </span>
        </div>

        {/* Size Selector */}
        {product.sizes.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 font-medium">Chọn size</p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedSize(s)}
                  className={`px-4 py-2 cursor-pointer rounded border transition ${
                    selectedSize?.label === s.label
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300 hover:border-black"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity Selector */}
        <div className="mb-6">
          <p className="mb-2 font-medium">Số lượng</p>
          <div className="flex items-center">
            <button
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="w-10 h-10 border border-black rounded-full cursor-pointer"
            >
              -
            </button>
            <span
              className="px-4 py-1 text-center"
              style={{ minWidth: "60px" }}
            >
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((prev) => prev + 1)}
              className="w-10 h-10 border border-black rounded-full cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Product Description */}
        {product.description && (
          <div className="mb-6">
            <p className="mb-2 font-medium">Mô tả sản phẩm</p>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>
        )}

        <button
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition cursor-pointer"
          onClick={handleAddToCart}
        >
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
}
