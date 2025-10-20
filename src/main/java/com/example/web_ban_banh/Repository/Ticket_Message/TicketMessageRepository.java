package com.example.web_ban_banh.Repository.Ticket_Message;

import com.example.web_ban_banh.Entity.TicketMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TicketMessageRepository extends JpaRepository<TicketMessage, Long> {
    List<TicketMessage> findByTicketTicketId(Long ticketId);
}