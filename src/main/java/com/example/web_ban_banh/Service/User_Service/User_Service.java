package com.example.web_ban_banh.Service.User_Service;

import com.example.web_ban_banh.DTO.Register_DTO.RegisterUserRequest_DTO;
import com.example.web_ban_banh.DTO.Register_DTO.UpdateUserRequest_DTO;
import com.example.web_ban_banh.DTO.User_DTO.Get.UserPublic_DTO;
import com.example.web_ban_banh.DTO.User_DTO.Get.UserSecret_DTO;
import com.example.web_ban_banh.Entity.OtpToken;
import com.example.web_ban_banh.Entity.PasswordResetToken;
import com.example.web_ban_banh.Entity.Role;
import com.example.web_ban_banh.Entity.User;
import com.example.web_ban_banh.Exception.BadRequestEx_400.BadRequestExceptionCustom;
import com.example.web_ban_banh.Exception.NotFoundEx_404.NotFoundExceptionCustom;
import com.example.web_ban_banh.Repository.PasswordResetToken.OtpTokenRepository;
import com.example.web_ban_banh.Repository.PasswordResetToken.PasswordResetToken_RePoIn;
import com.example.web_ban_banh.Repository.User.User_RepoIn;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import jakarta.validation.Valid;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.Optional;
import java.util.UUID;

@Service
public class User_Service implements User_ServiceIn {
    private User_RepoIn userRepo;
    private ModelMapper modelMapper;
    private PasswordEncoder passwordEncoder;
    private JavaMailSender mailSender;
    @Value("${app.password-reset.expiration}")
    private long expiryDuration;
    @Value("${spring.mail.username}")
    private String fromEmail;
    private PasswordResetToken_RePoIn passwordResetTokenRePo;
    private final String jwtSecret = "your-secret-key";
    private OtpTokenRepository otpTokenRepository;

    @Autowired
    public User_Service(User_RepoIn userRepo, ModelMapper modelMapper,PasswordEncoder passwordEncoder,JavaMailSender mailSender,PasswordResetToken_RePoIn passwordResetTokenRePo, OtpTokenRepository otpTokenRepository) {
        this.userRepo = userRepo;
        this.modelMapper = modelMapper;
        this.passwordEncoder=passwordEncoder;
        this.mailSender=mailSender;
        this.passwordResetTokenRePo=passwordResetTokenRePo;
        this.otpTokenRepository = otpTokenRepository;
    }
    @Override
    @Transactional
    public UserSecret_DTO createUser(RegisterUserRequest_DTO request) {
        if (userRepo.existsByUserName(request.getUserName())) {
            throw new BadRequestExceptionCustom("Username đã tồn tại");
        }
        if (userRepo.existsByEmail(request.getEmail())) {
            throw new BadRequestExceptionCustom("Email đã tồn tại");
        }
        if (userRepo.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new BadRequestExceptionCustom("Số điện thoại đã tồn tại");
        }

        // Map trực tiếp sang User
        User user = modelMapper.map(request, User.class);
        user.setActive(true);

        // Không cần tách họ tên nữa, giữ nguyên fullName
        user.setFullName(request.getFullName());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        User saved = userRepo.save(user);
        return modelMapper.map(saved, UserSecret_DTO.class);
    }

    //Phương thức lấy toàn bộ User (không có Username, Password)
    @Override
    @Transactional(readOnly = true)
    public Page<UserSecret_DTO> getAllUser(Pageable pageable) {
        Page<User>users=userRepo.findAll(pageable);
        return users.map(user->{
            UserSecret_DTO dto=modelMapper.map(user,UserSecret_DTO.class);
            return dto;
        });
    }

    //Phương thức hiển thị User theo ID (Có Username, Password)(Dùng để hiển thị phần thông tin cá nhân)
    @Override
    @Transactional(readOnly = true)
    public UserPublic_DTO findById(int id) {
        Optional<User> u=userRepo.findById(id);
        if(u.isEmpty()){
            throw new NotFoundExceptionCustom("Không tìm thấy User có id "+id);
        }
        User user=u.get();
        UserPublic_DTO userPublicDto=modelMapper.map(user,UserPublic_DTO.class);
        return userPublicDto;
    }

    //Phương thức hiển thị User theo Fullname (không có Username, Password)
    @Override
    @Transactional(readOnly = true)
    public Page<UserSecret_DTO> findByFullName(String fullName, Pageable pageable) {
        Page<User> users=userRepo.findByFullName(fullName,pageable);
        return users.map(user->{
            UserSecret_DTO dto=modelMapper.map(user,UserSecret_DTO.class);
            return dto;
        });

    }

    //Đăng ký
//    @Override
//    @Transactional
//    public UserPublic_DTO register(RegisterUserRequest_DTO request) {
//        boolean existsUsername = userRepo.existsByUserName(request.getUserName());
//        if (existsUsername) {
//            throw new BadRequestExceptionCustom("Username đã tồn tại");
//        }
//
//        boolean existEmail = userRepo.existsByEmail(request.getEmail());
//        if (existEmail) {
//            throw new BadRequestExceptionCustom("Email đã tồn tại");
//        }
//
//        boolean existPhoneNumber = userRepo.existsByPhoneNumber(request.getPhoneNumber());
//        if (existPhoneNumber) {
//            throw new BadRequestExceptionCustom("Số điện thoại đã tồn tại");
//        }
//
//        User user = new User();
//        user.setFullName(request.getFullName());
//        user.setAddress(request.getAddress());
//        user.setPhoneNumber(request.getPhoneNumber());
//        user.setDateOfBirth(request.getDateOfBirth());
//        user.setGender(request.getGender());
//        user.setRole(Role.USER);
//        user.setEmail(request.getEmail());
//        user.setUserName(request.getUserName());
//        user.setPassword(passwordEncoder.encode(request.getPassword()));
//        User create=userRepo.save(user);
//        UserPublic_DTO dto=modelMapper.map(create, UserPublic_DTO.class);
//
//        return dto;
//    }

    //Cập nhật
    @Override
    @Transactional
    public UserSecret_DTO updateUser(int id, @Valid UpdateUserRequest_DTO update) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new NotFoundExceptionCustom("Không tìm thấy User có id " + id));

        // Chỉ cập nhật các thông tin có thể thay đổi
        user.setFullName(update.getFullName());
        user.setAddress(update.getAddress());
        user.setGender(update.getGender());
        user.setDateOfBirth(update.getDateOfBirth());
        user.setEmail(update.getEmail());
        user.setPhoneNumber(update.getPhoneNumber());

        // Lưu và trả về DTO
        User updated = userRepo.saveAndFlush(user);
        return modelMapper.map(updated, UserSecret_DTO.class);
    }

    //Xóa
    @Override
    @Transactional
    public void deleteUser(int id) {
        Optional<User> u=userRepo.findById(id);
        if(u.isEmpty()){
            throw new NotFoundExceptionCustom("Không tìm thấy User có id "+id);
        }
        User user=u.get();

        userRepo.delete(user);
    }

    @Override
    @Transactional
    public void sendPasswordResetEmail(String email) {
        Optional<User> userOpt = userRepo.findByEmail(email);  // Thêm method findByEmail vào User_RepoIn nếu chưa có
        if (userOpt.isEmpty()) {
            throw new BadRequestExceptionCustom("Email không tồn tại");
        }
        User user = userOpt.get();

        // Tạo token ngẫu nhiên
        String token = UUID.randomUUID().toString();

        // Tạo expiry date
        Date expiryDate = new Date(System.currentTimeMillis() + expiryDuration);

        // Lưu token
        PasswordResetToken resetToken = new PasswordResetToken(token, expiryDate, user);
        passwordResetTokenRePo.save(resetToken);

        // Gửi email
        String resetLink = "http://localhost:5173/rspassbyemail?token=" + token;
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(email);
        message.setSubject("Yêu cầu đặt lại mật khẩu");
        message.setText("Click link để đặt lại mật khẩu: " + resetLink + "\nLink hết hạn sau 1 giờ.");
        mailSender.send(message);
    }

    @Override
    @Transactional
    public void resetPassword(String token, String newPassword) {
        Optional<PasswordResetToken> tokenOpt = passwordResetTokenRePo.findByToken(token);
        if (tokenOpt.isEmpty()) {
            throw new RuntimeException("Token không hợp lệ");
        }
        PasswordResetToken resetToken = tokenOpt.get();

        if (resetToken.isExpired()) {
            throw new RuntimeException("Token đã hết hạn");
        }

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(newPassword));  // Mã hóa password mới
        userRepo.save(user);

        // Xóa token sau khi dùng
        passwordResetTokenRePo.delete(resetToken);
    }

    @Override
    @Transactional
    public void changePassword(String username, String oldPassword, String newPassword) {
        User user = userRepo.findByUserName(username)
                .orElseThrow(() -> new NotFoundExceptionCustom("Người dùng không tồn tại"));

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new BadRequestExceptionCustom("Mật khẩu cũ không đúng");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepo.save(user);
    }

    //Xác thực người dùng qua OTP
    @Transactional
    public UserPublic_DTO registerWithOtp(RegisterUserRequest_DTO request) {
        boolean existsUsername = userRepo.existsByUserName(request.getUserName());
        if (existsUsername) {
            throw new BadRequestExceptionCustom("Username đã tồn tại");
        }

        boolean existEmail = userRepo.existsByEmail(request.getEmail());
        if (existEmail) {
            throw new BadRequestExceptionCustom("Email đã tồn tại");
        }

        boolean existPhoneNumber = userRepo.existsByPhoneNumber(request.getPhoneNumber());
        if (existPhoneNumber) {
            throw new BadRequestExceptionCustom("Số điện thoại đã tồn tại");
        }

        // Tạo user chưa active
        User user = new User();
        user.setFullName(request.getFullName());
        user.setAddress(request.getAddress());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setDateOfBirth(request.getDateOfBirth());
        user.setGender(request.getGender());
        user.setRole(Role.USER);
        user.setEmail(request.getEmail());
        user.setUserName(request.getUserName());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setActive(false);
        userRepo.save(user);

        // Tạo OTP
        String otp = String.format("%06d", (int)(Math.random() * 1000000));
        LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(5);

        OtpToken otpToken = new OtpToken();
        otpToken.setOtp(otp);
        otpToken.setExpiryTime(expiryTime);
        otpToken.setUser(user);
        otpTokenRepository.save(otpToken);

        // Gửi email
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(user.getEmail());
        message.setSubject("Xác thực tài khoản");
        message.setText("Mã OTP của bạn là: " + otp + "\nMã sẽ hết hạn sau 5 phút.");
        mailSender.send(message);

        return modelMapper.map(user, UserPublic_DTO.class);
    }

    @Transactional
    public void verifyOtp(String email, String otp) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new BadRequestExceptionCustom("Không tìm thấy user với email " + email));

        OtpToken otpToken = otpTokenRepository.findByUserAndOtp(user, otp)
                .orElseThrow(() -> new BadRequestExceptionCustom("OTP không đúng"));

        if (otpToken.getExpiryTime().isBefore(LocalDateTime.now())) {
            throw new BadRequestExceptionCustom("OTP đã hết hạn");
        }

        // Kích hoạt tài khoản
        user.setActive(true);
        userRepo.save(user);

        // Xóa OTP để tránh dùng lại
        otpTokenRepository.delete(otpToken);
    }

    @Override
    public void resendOtp(String email) {
        // Lấy user theo email
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new BadRequestExceptionCustom("Không tìm thấy user với email " + email));

        if (user.isActive()) {
            throw new BadRequestExceptionCustom("Tài khoản đã được kích hoạt, không thể gửi OTP");
        }

        // Sinh OTP mới
        String otp = String.format("%06d", (int)(Math.random() * 1000000));
        LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(5);

        // Lưu hoặc cập nhật OTP trong DB
        OtpToken otpToken = otpTokenRepository.findByUser(user)
                .orElse(new OtpToken());
        otpToken.setUser(user);
        otpToken.setOtp(otp);
        otpToken.setExpiryTime(expiryTime);
        otpTokenRepository.save(otpToken);

        // Gửi email OTP
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(user.getEmail());
        message.setSubject("Gửi lại mã OTP xác thực");
        message.setText("Mã OTP mới của bạn là: " + otp + "\nMã sẽ hết hạn sau 5 phút.");
        mailSender.send(message);
    }

    @Override
    public UserPublic_DTO findByUsername(String username) {
        Optional<User> userOpt=userRepo.findByUserName(username);
        if(userOpt.isPresent()){
            User user=userOpt.get();
            UserPublic_DTO dto=modelMapper.map(user,UserPublic_DTO.class);
            return dto;
        }
        return null;
    }

    @Override
    public int getUserIdFromToken(String token) {
        Claims claims = Jwts.parser()
                .setSigningKey(jwtSecret.getBytes())
                .parseClaimsJws(token)

                .getBody();
        return Integer.parseInt(claims.getSubject());
    }


}
