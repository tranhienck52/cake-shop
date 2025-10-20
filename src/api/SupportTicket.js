import api from "./axios";

// 🚀 Dán token Postman trực tiếp ở đây


const API_URL = "/api/support/tickets";

// Tạo ticket mới
export const createTicket = async (ticketDTO) => {
  const res = await api.post(API_URL, ticketDTO);
  return res.data;
};

// Lấy danh sách ticket của user hiện tại
export const getMyTickets = async () => {
  const res = await api.get(`${API_URL}/mine`);
  return res.data;
};

// (Admin) Lấy tất cả ticket (hỗ trợ filter status & keyword)
export const adminGetTickets = async (params = {}) => {
  const res = await api.get(API_URL, { params });
  return res.data;
};

// Lấy chi tiết ticket theo id
export const getTicketDetail = async (ticketId) => {
  const res = await api.get(`${API_URL}/${ticketId}`);
  return res.data;
};

// Thêm message vào ticket
export const addMessage = async (ticketId, message) => {
  const res = await api.post(`${API_URL}/${ticketId}/messages`, { message });
  return res.data;
};

// Cập nhật trạng thái ticket (Admin)
export const updateTicketStatus = async (ticketId, status) => {
  const res = await api.post(`${API_URL}/${ticketId}/status`, { status });
  return res.data;
};
