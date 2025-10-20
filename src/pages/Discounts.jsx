import { useState, useEffect, useMemo } from "react";
import {
  getAllDiscounts,
  createDiscount,
  updateDiscount,
  deleteDiscount,
} from "../api/discountApi.js";

function Discounts() {
  const [discounts, setDiscounts] = useState([]);
  const [newDiscount, setNewDiscount] = useState({
    value: "",
    code: "",
    startDate: "",
    endDate: "",
    activated: false,
  });
  const [editId, setEditId] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");

  // --- phân trang ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // --- Hàm parse ngày backend "dd/MM/yyyy" -> JS Date ---
  const parseDateFromBackend = (dateStr) => {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split("/");
    return new Date(`${year}-${month}-${day}`);
  };

  // --- Hàm format JS Date -> "dd/MM/yyyy" gửi backend ---
  const formatDateForBackend = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  };

  // --- Load dữ liệu từ API ---
  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    try {
      const data = await getAllDiscounts();
      setDiscounts(data);
    } catch (error) {
      console.error("Error loading discounts:", error);
    }
  };

  // --- Lưu dữ liệu ---
  const handleSave = async () => {
    try {
      const payload = {
        ...newDiscount,
        startDate: formatDateForBackend(newDiscount.startDate),
        endDate: formatDateForBackend(newDiscount.endDate),
      };

      if (editId) {
        await updateDiscount(editId, payload);
      } else {
        await createDiscount(payload);
      }

      fetchDiscounts();
      closePopup();
    } catch (error) {
      console.error("Error saving discount:", error);
    }
  };

  // --- Sửa ---
  const handleEdit = (discount) => {
    setNewDiscount({
      value: discount.value,
      code: discount.code,
      startDate: parseDateFromBackend(discount.startDate)
        ?.toISOString()
        .split("T")[0] || "",
      endDate: parseDateFromBackend(discount.endDate)
        ?.toISOString()
        .split("T")[0] || "",
      activated: discount.activated,
    });
    setEditId(discount.id);
    setShowPopup(true);
  };

  // --- Xóa ---
  const handleDelete = async (id) => {
    try {
      await deleteDiscount(id);
      fetchDiscounts();
    } catch (error) {
      console.error("Error deleting discount:", error);
    }
  };

  // --- Mở popup thêm mới ---
  const openPopup = () => {
    setNewDiscount({
      value: "",
      code: "",
      startDate: "",
      endDate: "",
      activated: false,
    });
    setEditId(null);
    setShowPopup(true);
  };

  // --- Đóng popup ---
  const closePopup = () => {
    setShowPopup(false);
    setEditId(null);
  };

  // --- Lọc + sắp xếp ---
  const filteredDiscounts = useMemo(() => {
    let result = discounts.filter(
      (discount) =>
        discount.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        discount.id.toString().includes(searchTerm)
    );

    if (sortOption === "value") {
      result = [...result].sort((a, b) => Number(a.value) - Number(b.value));
    } else if (sortOption === "date") {
      result = [...result].sort(
        (a, b) =>
          parseDateFromBackend(b.startDate)?.getTime() -
          parseDateFromBackend(a.startDate)?.getTime()
      );
    }

    return result;
  }, [discounts, searchTerm, sortOption]);

  // --- chia trang ---
  const totalPages = Math.ceil(filteredDiscounts.length / itemsPerPage);
  const currentData = filteredDiscounts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div div className="p-4 ml-20 mr-90">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Quản lý mã giảm giá
      </h1>

      {/* Thanh công cụ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <input
          type="text"
          placeholder="Tìm theo ID hoặc mã..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-md p-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={sortOption}
          onChange={(e) => {
            setSortOption(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-md p-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Sắp xếp --</option>
          <option value="value">Theo giá trị (tăng dần)</option>
          <option value="date">Theo ngày bắt đầu (mới nhất)</option>
        </select>

        <button
          onClick={openPopup}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition w-full md:w-auto"
        >
          + Thêm mã giảm giá
        </button>
      </div>

      {/* Bảng danh sách */}
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="border p-3 text-left">ID</th>
              <th className="border p-3 text-left">Mã</th>
              <th className="border p-3 text-left">Giá trị</th>
              <th className="border p-3 text-left">Ngày bắt đầu</th>
              <th className="border p-3 text-left">Ngày kết thúc</th>
              <th className="border p-3 text-left">Kích hoạt</th>
              <th className="border p-3 text-left">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((discount) => (
              <tr key={discount.id} className="hover:bg-gray-50">
                <td className="border p-3">{discount.id}</td>
                <td className="border p-3">{discount.code}</td>
                <td className="border p-3">{discount.value}</td>
                <td className="border p-3">
                  {discount.startDate
                    ? parseDateFromBackend(discount.startDate).toLocaleDateString(
                      "vi-VN"
                    )
                    : ""}
                </td>
                <td className="border p-3">
                  {discount.endDate
                    ? parseDateFromBackend(discount.endDate).toLocaleDateString(
                      "vi-VN"
                    )
                    : ""}
                </td>
                <td className="border p-3">{discount.activated ? "Có" : "Không"}</td>
                <td className="border p-3 space-x-2">
                  <button
                    onClick={() => handleEdit(discount)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(discount.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
            {currentData.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center p-4 text-gray-500">
                  Không tìm thấy mã giảm giá nào.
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
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Trước
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded ${currentPage === i + 1
                  ? "bg-blue-500 text-white"
                  : "bg-white hover:bg-gray-100"
                }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Sau
          </button>
        </div>
      )}

      {/* Popup thêm/sửa */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              {editId ? "Cập nhật mã giảm giá" : "Thêm mã giảm giá"}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <input
                type="number"
                placeholder="Giá trị"
                value={newDiscount.value}
                onChange={(e) =>
                  setNewDiscount({ ...newDiscount, value: e.target.value })
                }
                className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Mã"
                value={newDiscount.code}
                onChange={(e) =>
                  setNewDiscount({ ...newDiscount, code: e.target.value })
                }
                className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="date"
                value={newDiscount.startDate}
                onChange={(e) =>
                  setNewDiscount({ ...newDiscount, startDate: e.target.value })
                }
                className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="date"
                value={newDiscount.endDate}
                onChange={(e) =>
                  setNewDiscount({ ...newDiscount, endDate: e.target.value })
                }
                className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={newDiscount.activated}
                onChange={(e) =>
                  setNewDiscount({
                    ...newDiscount,
                    activated: e.target.value === "true",
                  })
                }
                className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="false">Chưa kích hoạt</option>
                <option value="true">Đã kích hoạt</option>
              </select>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={closePopup}
                  className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
                >
                  Hủy
                </button>
                <button
                  onClick={handleSave}
                  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                >
                  {editId ? "Cập nhật" : "Thêm"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Discounts;
