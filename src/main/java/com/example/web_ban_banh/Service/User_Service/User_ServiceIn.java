package com.example.web_ban_banh.Service.User_Service;

import com.example.web_ban_banh.DTO.Register_DTO.RegisterUserRequest_DTO;
import com.example.web_ban_banh.DTO.Register_DTO.UpdateUserRequest_DTO;
import com.example.web_ban_banh.DTO.User_DTO.Get.UserPublic_DTO;
import com.example.web_ban_banh.DTO.User_DTO.Get.UserSecret_DTO;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface User_ServiceIn {
    public Page<UserSecret_DTO>getAllUser(Pageable pageable);
    public UserPublic_DTO findById(int id);
    public Page<UserSecret_DTO> findByFullName(String fullName, Pageable pageable);

//    public UserPublic_DTO register(RegisterUserRequest_DTO request);
UserPublic_DTO registerWithOtp(RegisterUserRequest_DTO request);// phần thêm vào
    void verifyOtp(String email, String otp);// phần thêm vào
    void resendOtp(String email);// phần thêm vào

    public UserSecret_DTO updateUser(int id, @Valid UpdateUserRequest_DTO update);
    UserSecret_DTO createUser(RegisterUserRequest_DTO request);
    public void deleteUser(int id);

    public void sendPasswordResetEmail(String email);
    public void resetPassword(String token, String newPassword);

    public void changePassword(String userId, String currentPassword, String newPassword);
    public UserPublic_DTO findByUsername(String username);

    public int getUserIdFromToken(String token);
}
