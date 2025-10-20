import React, { useEffect, useState, useRef } from "react";
import {
  adminGetTickets,
  getTicketDetail,
  addMessage,
  updateTicketStatus,
} from "../api/SupportTicket";
import { Send, MessageCircle, Smile } from "lucide-react";
import EmojiPicker from "@emoji-mart/react";
import data from "@emoji-mart/data";

const AdminSupportChatPage = () => {
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef(null);

  // Fetch danh sách ticket
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await adminGetTickets();
        setTickets(res || []); // dùng trực tiếp res vì backend trả mảng JSON
      } catch (error) {
        console.error("Lỗi khi tải danh sách ticket:", error);
      }
    };
    fetchTickets();
  }, []);

  // Fetch chi tiết ticket khi chọn
  useEffect(() => {
    if (selected) {
      const fetchDetail = async () => {
        try {
          const res = await getTicketDetail(selected);
          setDetail(res || { messages: [] });
          setStatus(res?.status || "OPEN");
        } catch (error) {
          console.error("Lỗi khi tải chi tiết ticket:", error);
          setDetail({ messages: [] });
          setStatus("OPEN");
        }
      };
      fetchDetail();
    }
  }, [selected]);

  // Click ngoài emoji thì đóng
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Gửi message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim() || !selected) return;

    setLoading(true);
    try {
      const res = await addMessage(selected, message);
      setMessage("");
      setDetail((prev) => ({
        ...prev,
        messages: [...(prev?.messages || []), res],
      }));
    } catch (error) {
      console.error("Lỗi khi gửi tin nhắn:", error);
    } finally {
      setLoading(false);
      setShowEmojiPicker(false);
    }
  };

  // Đổi trạng thái
  const handleChangeStatus = async (e) => {
    e.preventDefault();
    if (!selected) return;

    setLoading(true);
    try {
      await updateTicketStatus(selected, status);
      setDetail((prev) => ({ ...prev, status }));
      setTickets((prev) =>
        prev.map((t) => (t.ticketId === selected ? { ...t, status } : t))
      );
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEmojiSelect = (emoji) => {
    setMessage((prev) => prev + emoji.native);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex items-center gap-4 animate-fade-in">
          <MessageCircle size={40} className="text-indigo-600 drop-shadow-md" />
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Quản lý hỗ trợ khách hàng
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Danh sách ticket */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <h3 className="text-2xl font-semibold p-6 text-gray-800 border-b border-gray-200">
              Danh sách yêu cầu
            </h3>
            <ul className="max-h-[600px] overflow-y-auto custom-scrollbar">
              {tickets.length > 0 ? (
                tickets.map((t) => (
                  <li
                    key={t.ticketId}
                    className={`p-5 border-b border-gray-100 cursor-pointer transition-all duration-300 hover:bg-indigo-50 hover:shadow-md ${selected === t.ticketId ? "bg-indigo-100 shadow-inner" : ""
                      }`}
                    onClick={() => setSelected(t.ticketId)}
                  >
                    <div className="font-semibold text-gray-800 text-lg">
                      {t.subject}
                    </div>
                    <div className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                      <span>{t.userName}</span>
                      <span>•</span>
                      <span
                        className={`font-medium ${t.status === "OPEN"
                            ? "text-red-500"
                            : t.status === "IN_PROGRESS"
                              ? "text-yellow-500"
                              : "text-green-500"
                          }`}
                      >
                        {t.status}
                      </span>
                      <span>•</span>
                      <span>{new Date(t.createdAt).toLocaleString()}</span>
                    </div>
                  </li>
                ))
              ) : (
                <li className="p-5 text-center text-gray-500">Không có ticket nào.</li>
              )}
            </ul>
          </div>

          {/* Chi tiết ticket */}
          {selected && detail && (
            <div className="col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-pink-50">
                <div>
                  <h4 className="text-2xl font-bold text-gray-800">{detail.subject}</h4>
                  <p className="text-gray-600 text-sm mt-1">{detail.userName}</p>
                  <p className="text-gray-500 text-sm mt-2 max-w-md">{detail.description}</p>
                </div>
                <form className="flex items-center gap-3" onSubmit={handleChangeStatus}>
                  <select
                    className="p-2.5 border border-gray-200 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-indigo-500 to-indigo-700 text-white px-4 py-2 rounded-lg hover:from-indigo-600 hover:to-indigo-800 transition-all duration-300 flex items-center gap-2"
                    disabled={loading}
                  >
                    {loading ? "Đang lưu..." : "Lưu"}
                  </button>
                </form>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[500px] custom-scrollbar">
                {detail?.messages?.length > 0 ? (
                  detail.messages.map((msg) => (
                    <div
                      key={msg.messageId}
                      className={`flex ${msg.isStaffReply ? "justify-start" : "justify-end"
                        } animate-slide-in`}
                    >
                      <div
                        className={`max-w-xs p-4 rounded-xl shadow-md text-sm transition-all duration-200 ${msg.isStaffReply
                            ? "bg-gradient-to-br from-indigo-100 to-indigo-200 text-gray-800"
                            : "bg-gradient-to-br from-pink-100 to-pink-200 text-gray-800"
                          }`}
                      >
                        <strong className="block mb-1">
                          {msg.userName} {msg.isStaffReply ? "(Admin)" : ""}
                        </strong>
                        <p className="text-base">{msg.message}</p>
                        <span className="text-xs text-gray-500 mt-1 block">
                          {new Date(msg.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500">Chưa có tin nhắn nào.</p>
                )}
              </div>

              {/* Input */}
              {detail.status === "RESOLVED" || detail.status === "CLOSED" ? (
                <p className="text-center p-6 text-gray-400 font-medium">
                  Ticket đã đóng, không thể gửi tin nhắn.
                </p>
              ) : (
                <form
                  className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 relative"
                  onSubmit={handleSendMessage}
                >
                  <div className="relative flex-1">
                    <input
                      className="w-full border border-gray-200 p-3 pl-10 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Nhập nội dung trả lời..."
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-indigo-600 transition-all duration-200"
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      disabled={loading}
                    >
                      <Smile size={20} />
                    </button>
                  </div>
                  <button
                    className="bg-gradient-to-r from-indigo-500 to-indigo-700 text-white p-3 rounded-lg hover:from-indigo-600 hover:to-indigo-800 transition-all duration-300 flex items-center"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "..." : <Send size={20} />}
                  </button>
                  {showEmojiPicker && (
                    <div ref={emojiPickerRef} className="absolute bottom-16 left-0 z-10">
                      <EmojiPicker
                        data={data}
                        onEmojiSelect={handleEmojiSelect}
                        theme="light"
                        previewPosition="none"
                        skinTonePosition="none"
                        emojiSize={24}
                        emojiButtonSize={36}
                      />
                    </div>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSupportChatPage;
