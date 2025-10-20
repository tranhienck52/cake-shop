package com.example.web_ban_banh.Service.Support_Ticket;

import java.util.List;

import com.example.web_ban_banh.DTO.Support_Ticket_DTO.TicketDTO;
import com.example.web_ban_banh.DTO.Support_Ticket_DTO.TicketMessageDTO;


public interface SupportTicketService {
    TicketDTO createTicket(TicketDTO dto, Integer userId);
    List<TicketDTO> getTicketsByUser(Integer userId);
    List<TicketDTO> adminGetTickets(String status, String keyword);
    TicketDTO getTicketDetail(Integer ticketId, Integer currentUserId, boolean isAdmin);
    TicketMessageDTO addMessage(Integer ticketId, Integer userId, String message, boolean isStaff);
    void updateStatus(Integer ticketId, String status);
}

