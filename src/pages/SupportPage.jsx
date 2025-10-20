import React, { useEffect, useState } from "react";
import {
  createTicket,
  getMyTickets,
  getTicketDetail,
  addMessage,
} from "../api/SupportTicket.js";
import {
  MessageCircle,
  Send,
  Plus,
  HelpCircle,
  Clock,
  Users,
  Shield,
  AlertTriangle,
  CheckCircle,
  X,
  MessageSquare,
} from "lucide-react";

const defaultTicket = { subject: "", description: "", priority: "LOW" };

const SupportPage = () => {
  const [showNew, setShowNew] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const [form, setForm] = useState(defaultTicket);
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load danh sách ticket
  useEffect(() => {
    (async () => {
      try {
        const res = await getMyTickets();
        // hỗ trợ cả trường hợp API trả trực tiếp mảng hoặc trả axios response
        const data = Array.isArray(res?.data) ? res.data : res;
        setTickets(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Lỗi lấy tickets:", err);
        setTickets([]);
      }
    })();
  }, [showNew]); // khi đóng/mở form sẽ refresh list

  // Load chi tiết ticket
  useEffect(() => {
    if (!selected) {
      setDetail(null);
      return;
    }
    (async () => {
      try {
        const res = await getTicketDetail(selected);
        setDetail(res?.data || res || null);
      } catch (err) {
        console.error("Lỗi lấy detail:", err);
        setDetail(null);
      }
    })();
  }, [selected]);

  // Gửi ticket mới (bây giờ refresh list sau khi tạo)
  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createTicket(form);
      // lấy lại danh sách sau khi tạo
      const res = await getMyTickets();
      const data = Array.isArray(res?.data) ? res.data : res;
      setTickets(Array.isArray(data) ? data : []);
      setForm(defaultTicket);
      setShowNew(false); // nếu muốn form vẫn mở thì bỏ dòng này
    } catch (err) {
      console.error("Lỗi tạo ticket:", err);
    } finally {
      setLoading(false);
    }
  };

  // Gửi message mới
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await addMessage(selected, message);
      setMessage("");
      setDetail((prev) =>
        prev
          ? { ...prev, messages: [...(prev.messages || []), res.data || res] }
          : prev
      );
    } catch (err) {
      console.error("Lỗi gửi message:", err);
    } finally {
      setLoading(false);
    }
  };

  // Helpers (giữ nguyên)
  const getStatusColor = (status) => {
    switch (status) {
      case "RESOLVED":
        return "bg-green-100 text-green-800";
      case "IN_PROGRESS":
        return "bg-yellow-100 text-yellow-800";
      case "OPEN":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "HIGH":
        return "bg-red-100 text-red-800";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800";
      case "LOW":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityLabel = (priority) =>
    ({ HIGH: "Khẩn cấp", MEDIUM: "Cao", LOW: "Thường" }[priority] || priority);

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "HIGH":
        return <AlertTriangle className="w-3 h-3" />;
      case "MEDIUM":
        return <Clock className="w-3 h-3" />;
      case "LOW":
        return <CheckCircle className="w-3 h-3" />;
      default:
        return <Clock className="w-3 h-3" />;
    }
  };

  const getStatusLabel = (status) =>
  ({
    OPEN: "Mới tạo",
    IN_PROGRESS: "Đang xử lý",
    RESOLVED: "Đã giải quyết",
    CLOSED: "Đã đóng",
  }[status] || status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 py-16 mb-8 text-center text-white">
        <MessageCircle className="mx-auto mb-6" size={64} />
        <h1 className="text-4xl font-bold mb-4">Trung tâm hỗ trợ khách hàng</h1>
        <p className="text-xl text-blue-100 mb-8">
          Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7
        </p>
      </div>

      <div className="max-w-4xl mx-auto py-10 px-3">
        {/* Quick actions */}
        <div className="mb-8 flex flex-wrap gap-4">
          <button
            className="bg-gradient-to-r from-blue-400 to-purple-400 text-white px-6 py-3 rounded-xl flex items-center gap-2"
            onClick={() => {
              setShowNew(!showNew);
              setShowFAQ(false);
            }}
          >
            <Plus size={20} /> Gửi yêu cầu mới
          </button>
          <button
            className="bg-white border px-6 py-3 rounded-xl flex items-center gap-2"
            onClick={() => {
              setShowFAQ(!showFAQ);
              setShowNew(false);
            }}
          >
            <HelpCircle size={20} /> FAQ
          </button>
        </div>

        {/* ========== New Ticket Form (restore here) ========== */}
        {showNew && (
          <div className="bg-white rounded-2xl shadow-xl border mb-8 overflow-hidden animate-in slide-in-from-top duration-300">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <MessageSquare size={24} />
                  Gửi yêu cầu hỗ trợ mới
                </h3>
                <button
                  onClick={() => setShowNew(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <form onSubmit={handleCreate} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Chủ đề
                </label>
                <input
                  type="text"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-blue-500 focus:outline-none transition-colors"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Nhập chủ đề..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nội dung
                </label>
                <textarea
                  rows="4"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-blue-500 focus:outline-none transition-colors"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Mô tả chi tiết vấn đề của bạn..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mức ưu tiên
                </label>
                <select
                  className="border-2 border-gray-200 rounded-xl p-3 focus:border-blue-500 focus:outline-none transition-colors"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option value="LOW">Thường</option>
                  <option value="MEDIUM">Cao</option>
                  <option value="HIGH">Khẩn cấp</option>
                </select>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowNew(false);
                    setForm(defaultTicket);
                  }}
                  className="px-6 py-2 text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  <Send size={16} />
                  {loading ? "Đang gửi..." : "Gửi hỗ trợ"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Danh sách ticket và chi tiết (giữ nguyên phần còn lại) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Danh sách */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <MessageCircle className="text-blue-500" size={28} />
              Lịch sử hỗ trợ
            </h3>
            <div className="bg-white rounded-xl shadow border">
              {tickets.length === 0 ? (
                <div className="p-6 text-center text-gray-400">
                  <MessageCircle className="mx-auto mb-4 text-gray-300" size={48} />
                  Chưa có ticket nào
                </div>
              ) : (
                <div className="divide-y">
                  {tickets.map((t) => (
                    <div
                      key={t.ticketId}
                      className={`p-4 cursor-pointer hover:bg-blue-50 ${selected === t.ticketId ? "bg-gradient-to-r from-blue-100 via-purple-50" : ""
                        }`}
                      onClick={() => setSelected(t.ticketId)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(t.status)}`}>
                          {getStatusLabel(t.status)}
                        </span>
                        {t.priority && (
                          <span className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${getPriorityColor(t.priority)}`}>
                            {getPriorityIcon(t.priority)}
                            {getPriorityLabel(t.priority)}
                          </span>
                        )}
                      </div>
                      <div className="font-bold">{t.subject}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(t.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Chi tiết */}
          <div>
            {selected && detail ? (
              <div className="bg-white rounded-xl shadow border p-4 flex flex-col h-full">
                <div className="font-bold text-lg">{detail.subject}</div>
                <div className="text-sm text-gray-600 mb-4">{detail.description}</div>

                <div className="flex-1 overflow-y-auto border rounded bg-gray-50 p-2 space-y-2 mb-4">
                  {(detail.messages || []).map((msg) => (
                    <div key={msg.messageId} className={`flex ${msg.isStaffReply ? "justify-start" : "justify-end"}`}>
                      <div className={`px-3 py-2 rounded-xl text-sm ${msg.isStaffReply ? "bg-blue-100 text-blue-800" : "bg-pink-100 text-pink-800"}`}>
                        <div className="font-semibold">{msg.userName} {msg.isStaffReply && "(Admin)"}</div>
                        <div>{msg.message}</div>
                        <div className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleTimeString()}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {!["RESOLVED", "CLOSED"].includes(detail.status) && (
                  <form className="flex gap-2" onSubmit={handleSendMessage}>
                    <input className="flex-1 border rounded-xl p-2" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Nhập nội dung..." />
                    <button type="submit" className="bg-blue-500 text-white px-3 py-2 rounded-xl">
                      <Send size={20} />
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow border h-full flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <MessageCircle className="mx-auto mb-4 text-gray-300" size={64} />
                  Chọn một ticket để xem chi tiết
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
