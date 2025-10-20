import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./../ProductCard"; // Component hiển thị sản phẩm
import { debounce } from "lodash";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Hàm gọi API search
  const fetchProducts = async (q, p = 0) => {
    if (!q) {
      setProducts([]);
      setTotalPages(1);
      return;
    }

    try {
      const res = await axios.get("http://localhost:8080/product/productname", {
        params: { productName: q, page: p, size: 6 },
      });

      // Map dữ liệu backend về đúng format ProductCard
      const formattedProducts = (res.data.content || []).map((p) => ({
        id: p.id,
        name: p.productname,
        image: p.img, // placeholder nếu img null
        price: p.promotionalPrice,
        originalPrice: p.originalPrice,
        sizes: (p.productSizes || []).map((s) => ({
          id: s.id,
          label: s.label,
          price: s.promotionalPrice,
          originalPrice: s.originalPrice,
          quantity: s.quantity,
        })),
        slug: p.slug,
        isNew: p.isNew,
        description: p.description || "",
      }));

      setProducts(formattedProducts);
      setTotalPages(res.data.totalPages || 1);
      setPage(res.data.number || 0);
    } catch (err) {
      console.error("Lỗi fetch sản phẩm:", err);
    }
  };

  // Debounce để giảm số lần gọi API khi người dùng gõ
  const debouncedFetch = debounce(fetchProducts, 300);

  useEffect(() => {
    debouncedFetch(query, page);
    // Cleanup debounce
    return () => debouncedFetch.cancel();
  }, [query, page]);

  return (
    <>
      <div className="max-w-7xl mx-auto mt-34">
        {/* Breadcrumb */}
        <nav className="text-gray-600 text-sm">
          <ol className="flex space-x-2">
            <li>
              <Link to="/" className="hover:text-[#9c5136]">
                Trang chủ
              </Link>
            </li>
            <li>/</li>
            <li>Tìm kiếm</li>
          </ol>
        </nav>
      </div>
      <div className="flex flex-col items-center max-w-7xl mx-auto mb-8">
        {/* Tiêu đề */}
        <h1 className="text-4xl font-bold pb-4 pt-4 text-center">Tìm kiếm</h1>

        {/* Ô tìm kiếm */}
        <div className="w-full max-w-xl relative">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            className="w-full border border-gray-300 rounded-none px-10 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0); // reset page khi search mới
            }}
          />
          {/* Icon kính lúp */}
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 max-w-7xl mx-auto">
          {products.length === 0 && query ? (
            <p className="col-span-full text-center text-gray-500 mt-8">
              Không tìm thấy sản phẩm nào
            </p>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 gap-2">
            <button
              disabled={page === 0}
              onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
              className={`px-3 py-1 cursor-pointer border rounded ${
                page === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "hover:bg-black hover:text-white"
              }`}
            >
              «
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`px-3 py-1 cursor-pointer border rounded ${
                  page === i
                    ? "bg-black text-white"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={page + 1 >= totalPages}
              onClick={() =>
                setPage((prev) => Math.min(prev + 1, totalPages - 1))
              }
              className={`px-3 py-1 cursor-pointer border rounded ${
                page + 1 >= totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "hover:bg-black hover:text-white"
              }`}
            >
              »
            </button>
          </div>
        )}
      </div>
    </>
  );
}


