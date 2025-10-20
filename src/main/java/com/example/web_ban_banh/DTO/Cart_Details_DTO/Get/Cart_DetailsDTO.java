package com.example.web_ban_banh.DTO.Cart_Details_DTO.Get;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cart_DetailsDTO {
    private int cartDetailsId;
    private int productId;
    private String productName;
    private int productSizeId;
    private int quantity;
    private double originalPrice;
    private double promotionalPrice;
}
