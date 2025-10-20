import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import {
  createTicket,
  getMyTickets,
  getTicketDetail,
  addMessage,
} from "../../api/SupportTicket";

export default function UserSupport() {
  const [tickets, setTickets] = useState([]);
  const [activeTicket, setActiveTicket] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [newTicketSubject, setNewTicketSubject] = useState("");
  const [newTicketDescription, setNewTicketDescription] = useState("");
  const [newTicketPriority, setNewTicketPriority] = useState("NORMAL");

  const messagesEndRef = useRef(null);

  // Lấy danh sách ticket khi mount
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getMyTickets();
        setTickets(data);
        if (data.length > 0) setActiveTicket(data[0]);
      } catch (err) {
        console.error("Lỗi lấy ticket:", err);
      }
    };
    fetchTickets();
  }, []);

  // Lấy chi tiết ticket khi chọn
  const handleSelectTicket = async (ticketId) => {
    try {
      const data = await getTicketDetail(ticketId);
      setActiveTicket(data);
    } catch (err) {
      console.error("Lỗi lấy chi tiết ticket:", err);
    }
  };

  // Auto scroll xuống tin nhắn mới
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeTicket?.messages]);

  // Xử lý gửi tin nhắn
  const handleSend = async () => {
    if (!newMessage.trim() || !activeTicket) return;
    try {
      const newMsg = await addMessage(activeTicket.ticketId, newMessage);
      setActiveTicket((prev) => ({
        ...prev,
        messages: [...(prev.messages || []), newMsg],
      }));
      setTickets((prev) =>
        prev.map((t) =>
          t.ticketId === activeTicket.ticketId
            ? { ...t, messages: [...(t.messages || []), newMsg] }
            : t
        )
      );
      setNewMessage("");
    } catch (err) {
      console.error("Lỗi gửi message:", err);
    }
  };

  // Tạo ticket mới
  const handleCreateTicket = async () => {
    if (!newTicketSubject.trim()) return;
    try {
      const ticketDTO = {
        subject: newTicketSubject,
        description: newTicketDescription,
        priority: newTicketPriority,
      };
      const newTicket = await createTicket(ticketDTO);
      setTickets((prev) => [newTicket, ...prev]);
      setActiveTicket(newTicket);
      setNewTicketSubject("");
      setNewTicketDescription("");
      setNewTicketPriority("NORMAL");
      setShowPopup(false);
    } catch (err) {
      console.error("Lỗi tạo ticket:", err);
    }
  };

  return (
    <div className="h-screen w-full p-6">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#9c5136]/30">
        <h2 className="font-bold text-lg">📂 Lịch sử hỗ trợ</h2>
        <button
          className="bg-[#9c5136] hover:bg-gray-300 hover:text-black text-white text-sm px-3 py-1 rounded-lg"
          onClick={() => setShowPopup(true)}
        >
          + Gửi yêu cầu mới
        </button>
      </div>

      <div className="flex gap-3 mt-4">
        {/* Sidebar danh sách tickets */}
        <div className="h-[80vh] w-1/3 bg-white overflow-y-auto p-2 rounded-lg border border-[#9c5136]/10">
          {tickets.length === 0 ? (
            <div className="text-center text-gray-500 py-6">Chưa có yêu cầu nào.</div>
          ) : (
            tickets.map((t) => (
              <div
                key={t.ticketId}
                onClick={() => handleSelectTicket(t.ticketId)}
                className={`p-3 mb-2 border rounded-lg cursor-pointer hover:bg-gray-100 ${
                  activeTicket?.ticketId === t.ticketId ? "bg-purple-50" : ""
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-yellow-100 text-yellow-600">
                    {t.status}
                  </span>
                  <span className="text-xs opacity-80">{t.priority}</span>
                </div>
                <h3 className="font-semibold text-gray-800 mt-1">{t.subject}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(t.createdAt).toLocaleString()}
                </p>
                {t.bookingReference && (
                  <p className="text-xs text-gray-400 mt-1">
                    Mã đặt hàng: {t.bookingReference}
                  </p>
                )}
              </div>
            ))
          )}
        </div>

        {/* Chat box */}
        <div className="flex-1 flex flex-col bg-white rounded-lg h-[80vh] border border-[#9c5136]/10">
          {activeTicket ? (
            <>
              <div className="p-4 border-b bg-gradient-to-r from-amber-800 to-blue-800 text-white flex items-center justify-between rounded-t-lg">
                <div>
                  <h3 className="font-semibold">{activeTicket.subject}</h3>
                  <div className="text-sm opacity-90 flex gap-2">
                    <span>{activeTicket.status}</span>
                    <span>{activeTicket.priority}</span>
                    {activeTicket.userName && <span>Người tạo: {activeTicket.userName}</span>}
                  </div>
                </div>
                <MessageCircle size={20} />
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {(activeTicket.messages || []).map((msg) => (
                  <div
                    key={msg.messageId}
                    className={`flex ${msg.isStaffReply ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-xl shadow ${
                        msg.isStaffReply
                          ? "bg-gray-200 text-gray-800 rounded-bl-none"
                          : "bg-blue-500 text-white rounded-br-none"
                      }`}
                    >
                      <p>{msg.message}</p>
                      <span className="block text-xs mt-1 opacity-70 text-right">
                        {msg.userName && <span>{msg.userName} - </span>}
                        {msg.createdAt
                          ? new Date(msg.createdAt).toLocaleString()
                          : new Date().toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 flex gap-2 border-t border-[#9c5136]/10">
                <input
                  type="text"
                  placeholder="Nhập nội dung hỗ trợ..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  onClick={handleSend}
                  className="bg-gradient-to-r from-amber-800 to-blue-800 text-white px-4 py-2 rounded-lg flex items-center justify-center"
                >
                  <Send size={18} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex justify-center items-center text-gray-500">
              Chưa chọn yêu cầu hỗ trợ nào.
            </div>
          )}
        </div>
      </div>

      {/* Popup tạo ticket mới */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-96 p-6 rounded-2xl shadow-xl">
            <h3 className="text-lg font-bold mb-4">📩 Gửi yêu cầu mới</h3>
            <input
              type="text"
              placeholder="Tiêu đề yêu cầu"
              value={newTicketSubject}
              onChange={(e) => setNewTicketSubject(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <textarea
              placeholder="Nội dung chi tiết"
              value={newTicketDescription}
              onChange={(e) => setNewTicketDescription(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows="4"
            />
            <select
              value={newTicketPriority}
              onChange={(e) => setNewTicketPriority(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Hủy
              </button>
              <button
                onClick={handleCreateTicket}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-800 to-blue-800 text-white"
              >
                Tạo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
