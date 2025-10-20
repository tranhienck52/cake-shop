package com.example.web_ban_banh.Controller.Address_Controller;

import com.example.web_ban_banh.DTO.Address_DTO.AddressDto;
import com.example.web_ban_banh.Service.Address_Service.AddressCreateForm;
import com.example.web_ban_banh.Service.Address_Service.AddressService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@Validated
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/v1/addresses")
public class AddressController {

    private final AddressService addressService;

    @GetMapping
    public ResponseEntity<?> getAllAddress(Pageable pageable){
        return ResponseEntity.ok(addressService.getAllAddress(pageable));
    }

    @PostMapping
    public ResponseEntity<?> createAddress(@RequestBody @Valid AddressCreateForm form,
                                           Authentication authentication){
        String username = authentication.getName(); // lấy username từ token
        AddressDto dto = addressService.createAddress(form, username);
        return ResponseEntity.ok(dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAddress(@PathVariable int id){
        addressService.deleteAddress(id);
        return ResponseEntity.ok("Delete successfully");
    }
}
