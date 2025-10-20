package com.example.web_ban_banh.Service.Cart_Service;

import com.example.web_ban_banh.DTO.Cart_DTO.Create.Create_CartDTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Cart_DTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Display_Cart_DTO;

import com.example.web_ban_banh.DTO.Order_DTO.CheckOutRequest.CheckOutRequestDTO;
import com.example.web_ban_banh.DTO.Order_DTO.CheckOutResponese.CheckOutResponseDTO;
import org.springframework.transaction.annotation.Transactional;

public interface Cart_ServiceIn {
//    public Cart_DTO addItem(int userId, Create_CartDTO req);

    @Transactional
    Cart_DTO addItem(int userId,Create_CartDTO req);

    public void deleteCart(int id);

    @Transactional(readOnly = true)
    Display_Cart_DTO findActiveCartByUserId(int id);

}
