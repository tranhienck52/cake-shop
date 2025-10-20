package com.example.web_ban_banh.Repository.Order;

import com.example.web_ban_banh.DTO.Order_DTO.Get.OrderDTO;
import com.example.web_ban_banh.Entity.Cart;
import com.example.web_ban_banh.Entity.CartStatus;
import com.example.web_ban_banh.Entity.Order;
import com.example.web_ban_banh.Entity.Status;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;
import java.util.Optional;
@Repository
public interface Order_RepoIn extends JpaRepository<Order,Integer>, JpaSpecificationExecutor<Order> {
  @Query("SELECT c FROM Cart c WHERE c.user.id=:userId AND c.status=:status ORDER BY c.id desc")
  Optional<Cart>findFirstByUserAndStatusOrderByIdDesc(@Param("userId") int userID,@Param("status") CartStatus status);
  Page<Order> findByUserId(int userId, Pageable pageable);//thêm mới trường này
}
