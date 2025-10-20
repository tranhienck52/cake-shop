import { useState, useEffect, useMemo } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAllOrders, updateOrder, getOrderDetails } from "../api/orderApi";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [editOrder, setEditOrder] = useState(null);
  const [editingStatusId, setEditingStatusId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await getAllOrders();
      setOrders(Array.isArray(res?.content) ? res.content : []);
    } catch (err) {
      toast.error("Lỗi lấy đơn hàng: " + err.message);
      setOrders([]);
    }
  };

  const fetchOrderDetails = async (orderId) => {
    try {
      const res = await getOrderDetails(orderId);
      setSelectedOrder(res || null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const order = orders.find((o) => o.orderId === orderId);
      if (!order) return;
      await updateOrder(orderId, { ...order, status: newStatus });
      toast.success("Cập nhật trạng thái thành công!");
      fetchOrders();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const openEditForm = (order) => {
    setEditOrder({
      orderId: order.orderId,
      deliveryAddress: order.deliveryAddress || "",
      totalAmount: order.totalAmount || 0,
    });
  };

  const handleUpdateOrder = async () => {
    if (!editOrder.deliveryAddress || !editOrder.totalAmount) {
      toast.error("Địa chỉ và tổng tiền không được để trống");
      return;
    }
    try {
      await updateOrder(editOrder.orderId, editOrder);
      toast.success("Cập nhật đơn hàng thành công!");
      setEditOrder(null);
      fetchOrders();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const filteredOrders = useMemo(() => {
    let result = orders.filter(
      (order) =>
        order.orderId.toString().includes(searchTerm.toLowerCase()) ||
        (order.deliveryAddress || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
    );

    if (sortOption === "total") {
      result = [...result].sort(
        (a, b) => Number(a.totalAmount) - Number(b.totalAmount)
      );
    } else if (sortOption === "date") {
      result = [...result].sort(
        (a, b) => new Date(b.orderDate) - new Date(a.orderDate)
      );
    }

    return result;
  }, [orders, searchTerm, sortOption]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div div className="p-4 ml-20 mr-90">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Quản lý đơn hàng</h1>

      {/* Search + sort */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm theo ID hoặc địa chỉ"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-1/3"
        />
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto"
        >
          <option value="">Sắp xếp</option>
          <option value="total">Theo tổng tiền (tăng dần)</option>
          <option value="date">Theo ngày đặt (mới nhất)</option>
        </select>
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="border p-3 text-left">ID</th>
              <th className="border p-3 text-left">Ngày đặt</th>
              <th className="border p-3 text-left">Trạng thái</th>
              <th className="border p-3 text-left">Tổng tiền</th>
              <th className="border p-3 text-left">Địa chỉ</th>
              <th className="border p-3 text-left">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.length > 0 ? (
              paginatedOrders.map((order) => (
                <tr key={order.orderId} className="hover:bg-gray-50">
                  <td className="border p-3">{order.orderId}</td>
                  <td className="border p-3">{order.orderDate || "-"}</td>
                  <td
                    className="border p-3 cursor-pointer"
                    onClick={() => setEditingStatusId(order.orderId)}
                  >
                    {editingStatusId === order.orderId ? (
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.orderId, e.target.value)
                        }
                        onBlur={() => setEditingStatusId(null)}
                        autoFocus
                        className="border rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="PENDING">Chờ xử lý</option>
                        <option value="SHIPPED">Đang giao</option>
                        <option value="CANCELED">Đã hủy</option>
                        <option value="COMPLETED">Hoàn thành</option>
                        <option value="FAILED">Thất bại</option>
                      </select>
                    ) : (
                      order.status || "-"
                    )}
                  </td>
                  <td className="border p-3">
                    {Number(order.totalAmount || 0).toLocaleString()} VNĐ
                  </td>
                  <td className="border p-3">{order.deliveryAddress || "-"}</td>
                  <td className="border p-3 space-x-2">
                    <button
                      onClick={() => fetchOrderDetails(order.orderId)}
                      className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition"
                    >
                      Xem chi tiết
                    </button>
                    <button
                      onClick={() => openEditForm(order)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                    >
                      Sửa
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center p-4 text-gray-500">
                  Không có dữ liệu đơn hàng.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-4 gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            « Trước
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${currentPage === i + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
                }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Sau »
          </button>
        </div>
      )}

      {/* Order details popup */}
      {selectedOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50"
>
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Chi tiết đơn hàng #{selectedOrder.orderId}
            </h2>
            <p>
              <strong>Ngày đặt:</strong> {selectedOrder.orderDate || "-"}
            </p>
            <p>
              <strong>Trạng thái:</strong> {selectedOrder.status || "-"}
            </p>
            <p>
              <strong>Tổng tiền:</strong>{" "}
              {Number(selectedOrder.totalAmount || 0).toLocaleString()} VNĐ
            </p>
            <p>
              <strong>Địa chỉ giao:</strong> {selectedOrder.deliveryAddress || "-"}
            </p>
            <p>
              <strong>Ghi chú:</strong> {selectedOrder.note || "-"}
            </p>
            {selectedOrder.orderDetails?.length > 0 ? (
              <div>
                <h3 className="font-bold mt-4">Sản phẩm:</h3>
                <ul className="list-disc pl-5">
                  {selectedOrder.orderDetails.map((item, index) => (
                    <li key={index}>
                      {item.productName} - Số lượng: {item.quantity} - Giá:{" "}
                      {Number(item.price).toLocaleString()} VNĐ
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-gray-500 mt-2">Không có sản phẩm trong đơn hàng.</p>
            )}
            <button
              onClick={() => setSelectedOrder(null)}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition mt-4"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* Edit order popup */}
      {editOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50"
>
          <div className="bg-white rounded-lg p-6 w-[400px] shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Cập nhật đơn hàng #{editOrder.orderId}
            </h2>
            <input
              type="text"
              placeholder="Địa chỉ giao hàng"
              value={editOrder.deliveryAddress}
              onChange={(e) =>
                setEditOrder({ ...editOrder, deliveryAddress: e.target.value })
              }
              className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 w-full"
            />
            <input
              type="number"
              placeholder="Tổng tiền"
              value={editOrder.totalAmount}
              onChange={(e) =>
                setEditOrder({ ...editOrder, totalAmount: e.target.value })
              }
              className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 w-full"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditOrder(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
              >
                Hủy
              </button>
              <button
                onClick={handleUpdateOrder}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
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

export default Orders;
