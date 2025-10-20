package com.example.web_ban_banh.Repository.PasswordResetToken;

import com.example.web_ban_banh.Entity.OtpToken;
import com.example.web_ban_banh.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OtpTokenRepository extends JpaRepository<OtpToken,Integer> {
    Optional<OtpToken> findByUser(User user);
    Optional<OtpToken> findByUserAndOtp(User user, String otp);
}
