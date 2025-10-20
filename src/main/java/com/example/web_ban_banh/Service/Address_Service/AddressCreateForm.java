package com.example.web_ban_banh.Service.Address_Service;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.validator.constraints.Length;

@Getter
@Setter
public class AddressCreateForm {
    @NotBlank
    private String fullname;

    @NotBlank
    private String address;

    @Length(min = 10, max = 15, message = "Số điện thoại phải từ 10 đến 15 ký tự")
    private String phoneAddress;
}
