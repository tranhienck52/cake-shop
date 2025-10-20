import { useEffect, useState, useMemo } from "react";
import {
  getAllProductSizes,
  updateProductSize,
  deleteProductSize,
} from "../api/productSizeApi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProductSizePage() {
  const [sizes, setSizes] = useState([]);
  const [editingSize, setEditingSize] = useState(null);

  // 🔹 Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 🔹 Tìm kiếm & sắp xếp
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState("id"); // trường mặc định
  const [sortOrder, setSortOrder] = useState("asc"); // asc | desc

  useEffect(() => {
    fetchSizes();
  }, []);

  const fetchSizes = async () => {
    try {
      const data = await getAllProductSizes();
      setSizes(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err.response?.data || err.message);
    }
  };

  const handleUpdate = async () => {
    try {
      await updateProductSize(editingSize.id, {
        ...editingSize,
        originalPrice: parseFloat(editingSize.originalPrice),
        promotionalPrice: parseFloat(editingSize.promotionalPrice),
        quantity: parseInt(editingSize.quantity),
      });
      toast.success("Cập nhật thành công!");
      setEditingSize(null);
      fetchSizes();
    } catch (err) {
      toast.error(err.response?.data || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa?")) return;
    try {
      await deleteProductSize(id);
      toast.success("Xóa thành công!");
      fetchSizes();
    } catch (err) {
      toast.error(err.response?.data || err.message);
    }
  };

  // 🔹 Lọc + sắp xếp
  const filteredAndSorted = useMemo(() => {
    let data = sizes;

    if (searchTerm) {
      data = data.filter(
        (s) =>
          s.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.label.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    data = [...data].sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      if (typeof valA === "string") valA = valA.toLowerCase();
      if (typeof valB === "string") valB = valB.toLowerCase();

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return data;
  }, [sizes, searchTerm, sortKey, sortOrder]);

  // 🔹 Phân trang
  const totalPages = Math.ceil(filteredAndSorted.length / itemsPerPage);
  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSorted.slice(start, start + itemsPerPage);
  }, [filteredAndSorted, currentPage]);

  return (
    <div className="p-4 ml-20 mr-90">
      <ToastContainer />
      <h1 className="text-2xl font-bold mb-4">Quản lý Kích thước sản phẩm</h1>

      {/* Thanh tìm kiếm + sắp xếp */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên hoặc label..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded-md flex-1"
        />
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
          className="border p-2 rounded-md"
        >
          <option value="id">ID</option>
          <option value="productName">Tên sản phẩm</option>
          <option value="originalPrice">Giá gốc</option>
          <option value="promotionalPrice">Giá khuyến mãi</option>
          <option value="quantity">Số lượng</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded-md"
        >
          <option value="asc">Tăng dần</option>
          <option value="desc">Giảm dần</option>
        </select>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên sản phẩm</th>
            <th className="border p-2">Label</th>
            <th className="border p-2">Giá gốc</th>
            <th className="border p-2">Giá khuyến mãi</th>
            <th className="border p-2">Số lượng</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((size) => (
            <tr key={size.id} className="hover:bg-gray-50">
              <td className="border p-2">{size.id}</td>
              <td className="border p-2">
                {editingSize?.id === size.id ? (
                  <input
                    type="text"
                    value={editingSize.productName || ""}
                    onChange={(e) =>
                      setEditingSize({ ...editingSize, productName: e.target.value })
                    }
                    className="border p-1 rounded-md w-full"
                  />
                ) : (
                  size.productName
                )}
              </td>
              <td className="border p-2">
                {editingSize?.id === size.id ? (
                  <input
                    type="text"
                    value={editingSize.label}
                    onChange={(e) =>
                      setEditingSize({ ...editingSize, label: e.target.value })
                    }
                    className="border p-1 rounded-md w-full"
                  />
                ) : (
                  size.label
                )}
              </td>
              <td className="border p-2">
                {editingSize?.id === size.id ? (
                  <input
                    type="number"
                    step="0.001"
                    value={editingSize.originalPrice}
                    onChange={(e) =>
                      setEditingSize({ ...editingSize, originalPrice: e.target.value })
                    }
                    className="border p-1 rounded-md w-full"
                  />
                ) : (
                  size.originalPrice
                )}
              </td>
              <td className="border p-2">
                {editingSize?.id === size.id ? (
                  <input
                    type="number"
                    step="0.001"
                    value={editingSize.promotionalPrice}
                    onChange={(e) =>
                      setEditingSize({
                        ...editingSize,
                        promotionalPrice: e.target.value,
                      })
                    }
                    className="border p-1 rounded-md w-full"
                  />
                ) : (
                  size.promotionalPrice
                )}
              </td>
              <td className="border p-2">
                {editingSize?.id === size.id ? (
                  <input
                    type="number"
                    value={editingSize.quantity}
                    onChange={(e) =>
                      setEditingSize({ ...editingSize, quantity: e.target.value })
                    }
                    className="border p-1 rounded-md w-full"
                  />
                ) : (
                  size.quantity
                )}
              </td>
              <td className="border p-2 flex gap-2">
                {editingSize?.id === size.id ? (
                  <button
                    onClick={handleUpdate}
                    className="bg-blue-500 text-white px-2 py-1 rounded-md hover:bg-blue-600"
                  >
                    Lưu
                  </button>
                ) : (
                  <button
                    onClick={() => setEditingSize(size)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded-md hover:bg-yellow-600"
                  >
                    Sửa
                  </button>
                )}
                <button
                  onClick={() => handleDelete(size.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
          {currentData.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center p-4 text-gray-500">
                Không có dữ liệu.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Thanh phân trang */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-4 gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded ${currentPage === i + 1 ? "bg-blue-500 text-white" : ""
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductSizePage;
