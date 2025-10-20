package com.example.web_ban_banh.Controller.Cart_Controller;

import com.example.web_ban_banh.DTO.Cart_DTO.Create.Create_CartDTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Cart_DTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Display_Cart_DTO;
import com.example.web_ban_banh.Entity.Cart;
import com.example.web_ban_banh.Entity.CartStatus;
import com.example.web_ban_banh.Repository.Cart.Cart_RepoIn;
import com.example.web_ban_banh.Service.Cart_Service.Cart_ServiceIn;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.Date;

@RestController
@RequestMapping("/cart")
@Validated
public class Cart_Controller {
    private Cart_ServiceIn cartService;
    private Cart_RepoIn cartRepo;

//    @Autowired
//    public Cart_Controller(Cart_ServiceIn cartService) {
//        this.cartService = cartService;
//    }

    @Autowired
    public Cart_Controller(Cart_ServiceIn cartService, Cart_RepoIn cartRepo) {
        this.cartService = cartService;
        this.cartRepo = cartRepo;
    }



    @PostMapping("/{id}")
    public ResponseEntity<?> addItem(@PathVariable int id,@RequestBody @Valid Create_CartDTO dto) {
        Cart_DTO cartDTO = cartService.addItem(id,dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?>deleteCart(@PathVariable int id){
        cartService.deleteCart(id);
        return ResponseEntity.ok("Đã xóa thành công giỏ Hàng");
    }

    @GetMapping("/by-id/{id}")
    public ResponseEntity<?>getCartById(@PathVariable int id){
        Display_Cart_DTO dto=cartService.findActiveCartByUserId(id);
        return ResponseEntity.ok(dto);
    }

}
