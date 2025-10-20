import React from "react";
import { Link } from "react-router-dom";
import { FaTimesCircle } from "react-icons/fa";

export default function PaymentFailed() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg w-full text-center">
        {/* Icon báo lỗi */}
        <FaTimesCircle className="mx-auto text-red-500" size={72} />

        {/* Tiêu đề */}
        <h1 className="text-3xl font-bold text-gray-800 mt-4">
          Thanh toán thất bại!
        </h1>

        {/* Nội dung mô tả */}
        <p className="text-gray-600 mt-2">
          Rất tiếc, giao dịch của bạn chưa được thực hiện thành công.
          Vui lòng thử lại hoặc chọn phương thức thanh toán khác.
        </p>

        {/* Nút quay lại mua sắm */}
        <Link
          to="/"
          className="mt-6 inline-block px-6 py-3 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
        >
          Quay lại trang chủ
        </Link>
      </div>
    </div>
  );
}
