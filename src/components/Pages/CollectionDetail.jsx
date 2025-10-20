// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import ProductCard from "../ProductCard";
// import FilterProduct from "../FilterProduct";
// import { getProductsByPage } from "../../API/productApi";
// import { getAllCategories } from "../../API/categoryApi";

// const CollectionDetail = () => {
//   const { collectionSlug } = useParams();

//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]); 
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [sortOption, setSortOption] = useState("Mặc định");

//   // Pagination
//   const [page, setPage] = useState(0);
//   const [size] = useState(6);
//   const [totalPages, setTotalPages] = useState(0);

//   const [selectedCategories, setSelectedCategories] = useState([]);

//   // Fetch categories
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const data = await getAllCategories();
//         setCategories(data); // không thêm "Tất cả sản phẩm" vào đây
//       } catch (err) {
//         console.error("Lỗi fetch categories:", err);
//       }
//     };
//     fetchCategories();
//   }, []);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);

//         let data;
//         if (collectionSlug === "tat-ca-san-pham") {
//           // nếu không chọn filter -> lấy tất cả
//           if (selectedCategories.length === 0) {
//             data = await getProductsByPage(page, size, "tat-ca-san-pham");
//           } else {
//             // gọi API theo selectedCategories
//             // tuỳ backend: có thể cần tạo API getProductsByCategories([...])
//             // tạm ví dụ gọi từng slug rồi merge
//             let all = [];
//             for (const slug of selectedCategories) {
//               const res = await getProductsByPage(page, size, slug);
//               all = [...all, ...(res.content || [])];
//             }
//             data = { content: all, totalPages: 1 };
//           }
//         } else {
//           // load theo slug bình thường
//           data = await getProductsByPage(page, size, collectionSlug);
//         }

//         if (sortOption === "Tên: Từ Z-A") {
//           const res = await axios.get("http://localhost:8080/product/ztoa"); // endpoint backend
//           data = { content: res.data, totalPages: 1 }; // tạm cho pagination
//           console.log("Data sorted Z-A:", res);
//         } else if (sortOption === "Tên: Từ A-Z") {
//           const res = await axios.get("http://localhost:8080/product/atoz"); // backend cần tạo tương tự
//           data = { content: res.data, totalPages: 1 };
//         } else {
//           // Các trường hợp khác vẫn giữ như cũ
//           data = await getProductsByPage(page, size, collectionSlug);
//         }

//         setProducts(data.content || []);
//         setTotalPages(data.totalPages || 1);
//       } catch (err) {
//         setError("Lỗi khi gọi API: " + err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [page, size, collectionSlug, selectedCategories, sortOption]);
  

//   // allCategories gồm cả "Tất cả sản phẩm" để dùng cho breadcrumb + tiêu đề
//   const allCategories = [
//     { id: 0, categoryName: "Tất cả sản phẩm", slug: "tat-ca-san-pham" },
//     ...categories,
//   ];

//   // Current category
//   const currentCategory = allCategories.find((c) => c.slug === collectionSlug);

//   // Format product data
//   const baseProducts = products.map((p) => ({
//     id: p.id,
//     name: p.productname,
//     image: p.img,
//     price: p.promotionalPrice,
//     originalPrice: p.originalPrice,
//     sizes:
//       p.productSizes?.map((s) => ({
//         id: s.id,
//         label: s.label,
//         price: s.promotionalPrice,
//         originalPrice: s.originalPrice,
//         quantity: s.quantity,
//       })) || [],
//     slug: p.slug,
//     isNew: p.isNew,
//     description: p.description || "",
//     categoryName: p.category?.categoryName || "",
//   }));

//   if (loading) return <p className="p-8 text-center">Đang tải sản phẩm...</p>;
//   if (error) return <p className="p-8 text-center">{error}</p>;
//   if (!currentCategory) {
//     return <p className="p-8 text-center">Danh mục không tồn tại</p>;
//   }

//   return (
//     <div className="max-w-7xl mx-auto mt-34 mb-20">
//       {/* Breadcrumb */}
//       <nav className="text-gray-600 text-sm mb-4">
//         <ol className="flex space-x-2">
//           <li>
//             <Link to="/" className="hover:text-[#9c5136]">
//               Trang chủ
//             </Link>
//           </li>
//           <li>/</li>
//           <li>
//             <Link to="/danh-muc-san-pham" className="hover:text-[#9c5136]">
//               Danh mục sản phẩm
//             </Link>
//           </li>
//           <li>/</li>
//           <li>{currentCategory.categoryName}</li>
//         </ol>
//       </nav>

//       <h1 className="text-4xl font-bold mb-10 text-center">
//         {currentCategory.categoryName}
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         {/* Sidebar filter */}
//         <div className="md:col-span-1">
//           {/* Truyền categories thật (không có "Tất cả sản phẩm") */}
//           <FilterProduct
//             collectionSlug={collectionSlug}
//             categories={categories}
//             onCategoryChange={setSelectedCategories}
//             onSortChange={setSortOption}
//           />
//         </div>

//         {/* Product grid */}
//         <div className="md:col-span-3">
//           {baseProducts.length === 0 ? (
//             <p className="text-center">Không có sản phẩm nào</p>
//           ) : (
//             <>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//                 {baseProducts.map((product) => (
//                   <ProductCard key={product.id} product={product} />
//                 ))}
//               </div>

//               {/* Pagination */}
//               <div className="flex justify-center mt-8 space-x-2">
//                 <button
//                   disabled={page === 0}
//                   onClick={() => setPage((prev) => prev - 1)}
//                   className={`px-3 py-1 cursor-pointer border rounded ${
//                     page === 0
//                       ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                       : "hover:bg-black hover:text-white"
//                   }`}
//                 >
//                   «
//                 </button>

//                 {[...Array(totalPages)].map((_, i) => (
//                   <button
//                     key={i}
//                     onClick={() => setPage(i)}
//                     className={`px-3 py-1 cursor-pointer border rounded ${
//                       page === i
//                         ? "bg-black text-white"
//                         : "bg-white hover:bg-gray-100"
//                     }`}
//                   >
//                     {i + 1}
//                   </button>
//                 ))}

//                 <button
//                   disabled={page + 1 >= totalPages}
//                   onClick={() => setPage((prev) => prev + 1)}
//                   className={`px-3 py-1 cursor-pointer border rounded ${
//                     page + 1 >= totalPages
//                       ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                       : "hover:bg-black hover:text-white"
//                   }`}
//                 >
//                   »
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CollectionDetail;



//có chỉnh sửa copy cả file
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import ProductCard from "../ProductCard";
import FilterProduct from "../FilterProduct";
import { getProductsByPage } from "../../api/productApi";
import { getAllCategories } from "../../api/categoryApi";

const CollectionDetail = () => {
  const { collectionSlug } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortOption, setSortOption] = useState("Mặc định");

  // Pagination
  const [page, setPage] = useState(0);
  const [size] = useState(6);
  const [totalPages, setTotalPages] = useState(0);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategories();
        setCategories(data);
      } catch (err) {
        console.error("Lỗi fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductsByPage(page, size, collectionSlug, sortOption);
        console.log("Dữ liệu API cuối cùng:", data);
        setProducts(data.content || []);
        setTotalPages(data.totalPages || 1);
      } catch (err) {
        setError("Lỗi khi gọi API: " + err.message);
        console.error("Chi tiết lỗi:", err.response?.data, err.response?.status);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [page, size, collectionSlug, sortOption]);

  // Handle category change
  const handleCategoryChange = (newCategorySlug) => {
    navigate(`/danh-muc-san-pham/${newCategorySlug}`);
    setPage(0); // Reset page when category changes
  };

  // allCategories gồm cả "Tất cả sản phẩm" để dùng cho breadcrumb + tiêu đề
  const allCategories = [
    { id: 0, categoryName: "Tất cả sản phẩm", slug: "tat-ca-san-pham" },
    ...categories,
  ];

  // Current category
  const currentCategory = allCategories.find((c) => c.slug === collectionSlug);

  // Format product data
  const baseProducts = products.map((p) => ({
    id: p.id,
    name: p.productname,
    image: p.img,
    price: p.promotionalPrice,
    originalPrice: p.originalPrice,
    sizes:
      p.productSizes?.map((s) => ({
        id: s.id,
        label: s.label,
        price: s.promotionalPrice,
        originalPrice: s.originalPrice,
        quantity: s.quantity,
      })) || [],
    slug: p.slug,
    isNew: p.isNew,
    description: p.description || "",
    categoryName: p.category?.categoryName || "",
  }));

  if (loading) return <p className="p-8 text-center">Đang tải sản phẩm...</p>;
  if (error) return <p className="p-8 text-center">{error}</p>;
  if (!currentCategory) {
    return <p className="p-8 text-center">Danh mục không tồn tại</p>;
  }

  return (
    <div className="max-w-7xl mx-auto mt-34 mb-20">
      {/* Breadcrumb */}
      <nav className="text-gray-600 text-sm mb-4">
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
          <li>{currentCategory.categoryName}</li>
        </ol>
      </nav>

      <h1 className="text-4xl font-bold mb-10 text-center">
        {currentCategory.categoryName}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar filter */}
        <div className="md:col-span-1">
          <FilterProduct
            collectionSlug={collectionSlug}
            categories={categories}
            onCategoryChange={handleCategoryChange}
            onSortChange={setSortOption}
            sortValue={sortOption} // Thêm prop sortValue
          />
        </div>

        {/* Product grid */}
        <div className="md:col-span-3">
          {baseProducts.length === 0 ? (
            <p className="text-center">Không có sản phẩm nào</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {baseProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center mt-8 space-x-2">
                <button
                  disabled={page === 0}
                  onClick={() => setPage((prev) => prev - 1)}
                  className={`px-3 py-1 cursor-pointer border rounded ${
                    page === 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "hover:bg-black hover:text-white"
                  }`}
                >
                  «
                </button>

                {[...Array(totalPages)].map((_, i) => (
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
                  onClick={() => setPage((prev) => prev + 1)}
                  className={`px-3 py-1 cursor-pointer border rounded ${
                    page + 1 >= totalPages
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "hover:bg-black hover:text-white"
                  }`}
                >
                  »
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollectionDetail;