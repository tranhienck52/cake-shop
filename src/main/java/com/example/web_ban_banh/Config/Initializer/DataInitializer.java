package com.example.web_ban_banh.Config.Initializer;

import com.example.web_ban_banh.Entity.Gender;
import com.example.web_ban_banh.Entity.Role;
import com.example.web_ban_banh.Entity.User;
import com.example.web_ban_banh.Repository.User.User_RepoIn;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Date;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(User_RepoIn userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            boolean hasAdmin = userRepository.existsByRole(Role.ADMIN);
            if (!hasAdmin) {
                User admin = new User();
                admin.setUserName("admin123");
                admin.setFullName("Administrator");
                admin.setEmail("admin@example.com");
                admin.setPassword(passwordEncoder.encode("123456")); // mã hoá password
                admin.setRole(Role.ADMIN);
                admin.setGender(Gender.Nam);
                admin.setAddress("Hà Nội");
                admin.setPhoneNumber("0123456789");
                admin.setDateOfBirth(new Date());
                admin.setActive(true);

                userRepository.save(admin);
                System.out.println("User ADMIN mặc định đã được tạo!");
            } else {
                System.out.println("Đã có user ADMIN trong database.");
            }
        };
    }
}
