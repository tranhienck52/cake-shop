package com.example.web_ban_banh.DTO.Address_DTO;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddressDto {
    private int id;

    private String fullname;

    @NotBlank(message = "Địa chỉ không được để trống")
    private String address;

    private String phoneAddress;
}
