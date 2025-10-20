import { useState, useEffect, useMemo } from "react";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../api/categoryApi.js";

function Categories() {
  const [categories, setCategories] = useState([]);

  // popup thêm
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [newCategory, setNewCategory] = useState({ categoryName: "" });

  // popup sửa
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editCategory, setEditCategory] = useState({ id: "", categoryName: "" });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");

  // ✅ phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 🔹 Load danh sách
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("❌ Lỗi khi load category:", err);
    }
  };

  // 🔹 Thêm
  const handleAdd = async () => {
    try {
      if (!newCategory.categoryName.trim()) {
        alert("Tên thể loại không được để trống!");
        return;
      }
      await createCategory({ categoryName: newCategory.categoryName });
      await fetchCategories();
      setShowAddPopup(false);
      setNewCategory({ categoryName: "" });
    } catch (err) {
      console.error("❌ Lỗi khi thêm:", err);
    }
  };

  // 🔹 Mở form sửa
  const handleEdit = (category) => {
    setEditId(category.id);
    setEditCategory({ id: category.id, categoryName: category.categoryName });
    setShowEditPopup(true);
  };

  // 🔹 Cập nhật
  const handleUpdate = async () => {
    try {
      if (!editCategory.categoryName.trim()) {
        alert("Tên thể loại không được để trống!");
        return;
      }
      await updateCategory(editId, { categoryName: editCategory.categoryName });
      await fetchCategories();
      setShowEditPopup(false);
      setEditId(null);
      setEditCategory({ id: "", categoryName: "" });
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật:", err);
    }
  };

  // 🔹 Xóa
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa thể loại này?")) return;
    try {
      await deleteCategory(id);
      await fetchCategories();
    } catch (err) {
      console.error("❌ Lỗi khi xóa:", err);
    }
  };

  // 🔹 Tìm kiếm + sắp xếp
  const filteredCategories = useMemo(() => {
    let result = categories.filter(
      (cat) =>
        cat.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.id?.toString().includes(searchTerm)
    );

    if (sortOption === "name") {
      result = [...result].sort((a, b) =>
        a.categoryName.localeCompare(b.categoryName, "vi")
      );
    }

    return result;
  }, [categories, searchTerm, sortOption]);

  // ✅ Phân trang
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCategories = filteredCategories.slice(indexOfFirst, indexOfLast);

  return (
    <div div className="p-4 ml-20 mr-90">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Quản lý thể loại</h1>

      {/* Thanh công cụ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <input
          type="text"
          placeholder="Tìm theo ID hoặc tên thể loại..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // reset về trang 1 khi search
          }}
          className="border rounded-md p-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border rounded-md p-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Sắp xếp --</option>
          <option value="name">Theo tên (A-Z)</option>
        </select>

        <button
          onClick={() => setShowAddPopup(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition w-full md:w-auto"
        >
          + Thêm thể loại
        </button>
      </div>

      {/* Bảng */}
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="border p-3 text-left">ID</th>
              <th className="border p-3 text-left">Tên thể loại</th>
              <th className="border p-3 text-left">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {currentCategories.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50">
                <td className="border p-3">{category.id}</td>
                <td className="border p-3">{category.categoryName}</td>
                <td className="border p-3 space-x-2">
                  <button
                    onClick={() => handleEdit(category)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
            {currentCategories.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center p-4 text-gray-500">
                  Không tìm thấy thể loại nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Phân trang */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded-md bg-gray-200 disabled:opacity-50"
          >
            Trước
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded-md ${currentPage === i + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded-md bg-gray-200 disabled:opacity-50"
          >
            Sau
          </button>
        </div>
      )}

      {/* Popup thêm */}
      {showAddPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50"
>
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">Thêm thể loại</h2>
            <input
              type="text"
              placeholder="Tên thể loại"
              value={newCategory.categoryName}
              onChange={(e) =>
                setNewCategory({ ...newCategory, categoryName: e.target.value })
              }
              className="border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowAddPopup(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
              >
                Hủy
              </button>
              <button
                onClick={handleAdd}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
              >
                Thêm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popup sửa */}
      {showEditPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">Cập nhật thể loại</h2>
            <input
              type="text"
              value={editCategory.id}
              readOnly
              className="border rounded-md p-2 bg-gray-100 w-full"
            />
            <input
              type="text"
              placeholder="Tên thể loại"
              value={editCategory.categoryName}
              onChange={(e) =>
                setEditCategory({
                  ...editCategory,
                  categoryName: e.target.value,
                })
              }
              className="border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowEditPopup(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
              >
                Hủy
              </button>
              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
              >
                Cập nhật
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Categories;
