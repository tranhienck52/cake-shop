package com.example.web_ban_banh.Service.Address_Service;

import com.example.web_ban_banh.DTO.Address_DTO.AddressDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AddressService {
    Page<AddressDto> getAllAddress(Pageable pageable);
    AddressDto getAddress(int id);
    AddressDto createAddress(AddressCreateForm form, String username);
    void deleteAddress(int id);
}
