package com.example.web_ban_banh.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.web_ban_banh.Entity.SupportTicket;



@Repository
public interface SupportTicketRepository extends JpaRepository<SupportTicket, Integer> {
    List<SupportTicket> findByUser_Id(Integer userId);
    List<SupportTicket> findByStatus(SupportTicket.Status status);
    List<SupportTicket> findBySubjectContainingIgnoreCase(String keyword);
    // Custom JPQL cho search nâng cao nếu muốn
}



