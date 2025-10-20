package com.example.web_ban_banh.DTO.Support_Ticket_DTO;

import java.sql.Timestamp;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TicketMessageDTO {
    private Long messageId;
    private Integer userId;
    private String userName;
    private String message;
    private Boolean isStaffReply;
    private Timestamp createdAt;
}

