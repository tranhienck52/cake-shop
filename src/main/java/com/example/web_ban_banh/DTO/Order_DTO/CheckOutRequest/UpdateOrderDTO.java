package com.example.web_ban_banh.DTO.Order_DTO.CheckOutRequest;

import com.example.web_ban_banh.Entity.Status;

public class UpdateOrderDTO {
    private Status status;             // Trạng thái đơn hàng
    private String deliveryAddress;    // Địa chỉ giao hàng
    private String paymentMethod;      // Phương thức thanh toán
    private String note;               // Ghi chú
    private Double totalAmount;        // Tổng tiền (tuỳ chọn)

    // Getters và Setters
    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }
}
