package com.example.web_ban_banh.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.validator.constraints.Length;

@Getter
@Setter
@Entity
@Table(name = "Address")
public class Address {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

    @Column(name = "fullname", nullable = false, length = 100)
    private String fullname;

    @Column(name = "address", nullable = false, length = 255)
    private String address;

    @Column(name = "phone_address", nullable = false, length = 15)
    @Length(min = 10, max = 15, message = "Số điện thoại phải từ 10 đến 15 ký tự")
    private String phoneAddress;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}
