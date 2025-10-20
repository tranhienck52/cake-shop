// có chỉnh sửa copy cả file
import React, { useEffect, useState } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "../api/productApi";
import { getAllCategories } from "../api/categoryApi"; // Import API getAllCategories
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState(null);
  const [sizes, setSizes] = useState([]);
  const [categories, setCategories] = useState([]); // State mới cho categories
  const [loading, setLoading] = useState(true);

  const [newProduct, setNewProduct] = useState({
    productname: "",
    describe: "",
    originalPrice: "",
    promotionalPrice: "",
    quantity: "",
    category: "", // Sẽ lưu categoryName hoặc slug tùy theo backend
    slug: "",
    isNew: false,
    productSizes: [],
    imgFile: null,
  });

  const [tempSizes, setTempSizes] = useState([
    { label: "", originalPrice: "", promotionalPrice: "", quantity: "" },
  ]);

  // const fetchSizes = async () => {
  //   try {
  //     console.log("Bắt đầu fetch kích thước...");
  //     const response = await axios.get("http://localhost:8080/productsize/", {
  //       headers: {
  //         Accept: "application/json",
  //       },
  //     });
  //     console.log("Dữ liệu kích thước nhận được:", response.data);
  //     if (Array.isArray(response.data)) {
  //       setSizes(response.data);
  //     } else {
  //       setSizes([]);
  //       setError("Danh sách kích thước không hợp lệ.");
  //     }
  //   } catch (err) {
  //     console.error("❌ Lỗi fetch kích thước:", err.message, err.response?.data);
  //     setError("Không thể tải danh sách kích thước. Vui lòng thử lại.");
  //     setSizes([]);
  //   }
  // };

  const fetchCategories = async () => {
    try {
      console.log("Bắt đầu fetch danh mục...");
      const response = await getAllCategories();
      console.log("Dữ liệu danh mục nhận được:", response);
      if (Array.isArray(response)) {
        setCategories(response);
      } else {
        setCategories([]);
        setError("Danh sách danh mục không hợp lệ.");
      }
    } catch (err) {
      console.error("❌ Lỗi fetch danh mục:", err.message, err.response?.data);
      setError("Không thể tải danh sách danh mục. Vui lòng thử lại.");
      setCategories([]);
    }
  };

  const fetchProducts = async (pageNum = 0) => {
    try {
      console.log("Bắt đầu fetch sản phẩm...");
      const response = await getAllProducts(pageNum);
      console.log("Dữ liệu sản phẩm nhận được:", response);
      if (typeof response === "string") {
        setProducts([]);
        setTotalPages(0);
      } else {
        setProducts(response.content || []);
        setTotalPages(response.totalPages || 0);
      }
    } catch (err) {
      console.error("❌ Lỗi fetch sản phẩm:", err.message, err.response?.data);
      setError("Không thể tải danh sách sản phẩm. Vui lòng thử lại.");
      setProducts([]);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchProducts(page),  fetchCategories()]);
      setLoading(false);
    };
    loadData();
  }, [page]);

  const openModal = (product = null) => {
    if (product) {
      setNewProduct({
        productname: product.productname || "",
        describe: product.description || "",
        originalPrice: product.originalPrice || "",
        promotionalPrice: product.promotionalPrice || "",
        quantity: product.quantity || "",
        category: product.category || "", // Giả sử category là categoryName
        slug: product.slug || "",
        isNew: product.isNew || false,
        productSizes: product.productSizes
          ? product.productSizes.map((size) => ({
              label: size.label || "",
              originalPrice: size.originalPrice || "",
              promotionalPrice: size.promotionalPrice || "",
              quantity: size.quantity || "",
            }))
          : [],
        imgFile: null,
      });
      setTempSizes(
        product.productSizes
          ? product.productSizes.map((size) => ({
              label: size.label || "",
              originalPrice: size.originalPrice || "",
              promotionalPrice: size.promotionalPrice || "",
              quantity: size.quantity || "",
            }))
          : [{ label: "", originalPrice: "", promotionalPrice: "", quantity: "" }]
      );
      setEditId(product.id);
    } else {
      setNewProduct({
        productname: "",
        describe: "",
        originalPrice: "",
        promotionalPrice: "",
        quantity: "",
        category: "",
        slug: "",
        isNew: false,
        productSizes: [],
        imgFile: null,
      });
      setTempSizes([{ label: "", originalPrice: "", promotionalPrice: "", quantity: "" }]);
      setEditId(null);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTempSizes([{ label: "", originalPrice: "", promotionalPrice: "", quantity: "" }]);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProduct({ ...newProduct, imgFile: file });
    }
  };

  const addSize = () => {
    setTempSizes([...tempSizes, { label: "", originalPrice: "", promotionalPrice: "", quantity: "" }]);
  };

  const removeSize = (index) => {
    setTempSizes(tempSizes.filter((_, i) => i !== index));
  };

  const handleSizeInputChange = (index, field, value) => {
    const updatedSizes = [...tempSizes];
    updatedSizes[index][field] = value;
    setTempSizes(updatedSizes);
  };

  const handleSave = async () => {
    if (!newProduct.describe.trim()) {
      setError("Mô tả sản phẩm không được để trống.");
      return;
    }
    if (!newProduct.category) {
      setError("Vui lòng chọn một danh mục.");
      return;
    }

    for (const size of tempSizes) {
      if (!size.label.trim()) {
        setError("Label của kích thước không được để trống.");
        return;
      }
      if (!size.originalPrice || parseFloat(size.originalPrice) < 0) {
        setError("Giá gốc của kích thước phải lớn hơn hoặc bằng 0.");
        return;
      }
      if (!size.promotionalPrice || parseFloat(size.promotionalPrice) < 0) {
        setError("Giá khuyến mãi của kích thước phải lớn hơn hoặc bằng 0.");
        return;
      }
      if (!size.quantity || parseInt(size.quantity) < 0) {
        setError("Số lượng của kích thước phải lớn hơn hoặc bằng 0.");
        return;
      }
    }

    try {
      const formData = new FormData();
      for (const key in newProduct) {
        if (key === "productSizes") {
          tempSizes.forEach((size, index) => {
            formData.append(`productSizes[${index}].label`, size.label);
            formData.append(`productSizes[${index}].originalPrice`, size.originalPrice);
            formData.append(`productSizes[${index}].promotionalPrice`, size.promotionalPrice);
            formData.append(`productSizes[${index}].quantity`, size.quantity);
          });
        } else if (key === "imgFile" && newProduct.imgFile) {
          const fieldName = editId ? "imgFile" : "img";
          formData.append(fieldName, newProduct.imgFile);
        } else if (key !== "imgFile") {
          formData.append(key, newProduct[key]);
        }
      }

      if (editId) {
        await updateProduct(editId, formData);
      } else {
        await createProduct(formData);
      }

      await fetchProducts(page);
      closeModal();
    } catch (err) {
      console.error("❌ Lỗi khi lưu sản phẩm:", err);
      setError("Không thể lưu sản phẩm. Vui lòng kiểm tra các trường và thử lại.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
    try {
      await deleteProduct(id);
      await fetchProducts(page);
    } catch (err) {
      console.error("❌ Lỗi khi xóa sản phẩm:", err);
      setError("Không thể xóa sản phẩm. Vui lòng thử lại.");
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="p-4 ml-20 mr-50">
      {loading ? (
        <div>Đang tải...</div>
      ) : (
        <>
          <h2 className="text-xl font-bold mb-4">Quản lý sản phẩm</h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4">
              {error}
            </div>
          )}

          <button
            onClick={() => openModal()}
            className="bg-green-500 text-white px-4 py-2 rounded-md mb-4"
          >
            ➕ Thêm sản phẩm
          </button>

          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">ID</th>
                  <th className="border p-2">Tên sản phẩm</th>
                  <th className="border p-2">Mô tả</th>
                  <th className="border p-2">Slug</th>
                  <th className="border p-2">Giá gốc</th>
                  <th className="border p-2">Giá khuyến mãi</th>
                  <th className="border p-2">Số lượng</th>
                  <th className="border p-2">Hình ảnh</th>
                  <th className="border p-2">Kích thước</th>
                  <th className="border p-2">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.length > 0 ? (
                  products.map((p) => (
                    <tr key={p.id}>
                      <td className="border p-2">{p.id}</td>
                      <td className="border p-2">{p.productname}</td>
                      <td className="border p-2">{p.description}</td>
                      <td className="border p-2">{p.slug}</td>
                      <td className="border p-2">{p.originalPrice}</td>
                      <td className="border p-2">{p.promotionalPrice}</td>
                      <td className="border p-2">{p.quantity}</td>
                      <td className="border p-2">
                        {p.img ? (
                          <img
                            src={p.img}
                            alt={p.productname}
                            className="h-16 w-16 object-cover"
                          />
                        ) : (
                          "Không có hình"
                        )}
                      </td>
                      <td className="border p-2">
                        {p.productSizes
                          ? p.productSizes
                              .map((size) => size.label || size.size || "")
                              .join(", ")
                          : "Không có"}
                      </td>
                      <td className="border p-2 space-x-2">
                        <button
                          onClick={() => openModal(p)}
                          className="bg-blue-500 text-white px-3 py-1 rounded-md"
                        >
                          ✏️ Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded-md"
                        >
                          🗑️ Xóa
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="text-center p-4">
                      Không có sản phẩm nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center mt-4 space-x-2">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 0}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md disabled:opacity-50"
              >
                Trước
              </button>
              <span className="px-4 py-2">
                Trang {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages - 1}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md disabled:opacity-50"
              >
                Sau
              </button>
            </div>
          )}

          {isModalOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
              <div className="bg-white p-6 rounded-lg w-[600px]">
                <h3 className="text-lg font-bold mb-4">
                  {editId ? "✏️ Cập nhật sản phẩm" : "➕ Thêm sản phẩm"}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Tên sản phẩm"
                    value={newProduct.productname}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, productname: e.target.value })
                    }
                    className="border rounded-md p-2"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Slug"
                    value={newProduct.slug}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, slug: e.target.value })
                    }
                    className="border rounded-md p-2"
                  />
                  <textarea
                    placeholder="Mô tả"
                    value={newProduct.describe}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, describe: e.target.value })
                    }
                    className="border rounded-md p-2 md:col-span-2"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Giá gốc"
                    value={newProduct.originalPrice}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        originalPrice: e.target.value,
                      })
                    }
                    className="border rounded-md p-2"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Giá khuyến mãi"
                    value={newProduct.promotionalPrice}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        promotionalPrice: e.target.value,
                      })
                    }
                    className="border rounded-md p-2"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Số lượng"
                    value={newProduct.quantity}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, quantity: e.target.value })
                    }
                    className="border rounded-md p-2"
                    required
                  />
                  <select
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, category: e.target.value })
                    }
                    className="border rounded-md p-2"
                    required
                  >
                    <option value="" disabled>
                      Chọn danh mục
                    </option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.categoryName}>
                        {category.categoryName}
                      </option>
                    ))}
                  </select>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newProduct.isNew}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, isNew: e.target.checked })
                      }
                    />
                    <span>Sản phẩm mới</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="border rounded-md p-2"
                  />
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Kích thước sản phẩm</h4>
                  {tempSizes.map((size, index) => (
                    <div key={index} className="border p-4 mb-2 rounded-md">
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Label (VD: Small, Medium)"
                          value={size.label}
                          onChange={(e) =>
                            handleSizeInputChange(index, "label", e.target.value)
                          }
                          className="border rounded-md p-2"
                          required
                        />
                        <input
                          type="number"
                          placeholder="Giá gốc"
                          value={size.originalPrice}
                          onChange={(e) =>
                            handleSizeInputChange(index, "originalPrice", e.target.value)
                          }
                          className="border rounded-md p-2"
                          required
                        />
                        <input
                          type="number"
                          placeholder="Giá khuyến mãi"
                          value={size.promotionalPrice}
                          onChange={(e) =>
                            handleSizeInputChange(index, "promotionalPrice", e.target.value)
                          }
                          className="border rounded-md p-2"
                          required
                        />
                        <input
                          type="number"
                          placeholder="Số lượng"
                          value={size.quantity}
                          onChange={(e) =>
                            handleSizeInputChange(index, "quantity", e.target.value)
                          }
                          className="border rounded-md p-2"
                          required
                        />
                      </div>
                      <button
                        onClick={() => removeSize(index)}
                        className="mt-2 text-red-500 hover:underline"
                      >
                        🗑️ Xóa kích thước
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addSize}
                    className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md"
                  >
                    ➕ Thêm kích thước
                  </button>
                </div>

                <div className="flex justify-end space-x-3 mt-4">
                  <button
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-400 text-white rounded-md"
                  >
                    ❌ Hủy
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-600 text-white rounded-md"
                  >
                    💾 Lưu
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;