package com.example.web_ban_banh.DTO.Register_DTO;

import com.example.web_ban_banh.Entity.Gender;
import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateUserRequest_DTO {
    @NotBlank(message = "Không được để trống Họ và Tên")
    private String fullName;

    @NotNull(message = "Không được để trống Giới Tính")
    private Gender gender;

    @Email
    private String email;

    private String phoneNumber;

    @PastOrPresent
    @JsonFormat(pattern = "yyyy-MM-dd")
    private Date dateOfBirth;

    private String address;
}
