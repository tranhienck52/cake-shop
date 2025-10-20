import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

export default function ThankYou() {
  const location = useLocation();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg w-full text-center">
        <FaCheckCircle className="mx-auto text-green-500" size={72} />

        <h1 className="text-3xl font-bold text-gray-800 mt-4">
          Cảm ơn bạn đã đặt hàng!
        </h1>
        <p className="text-gray-600 mt-2">
          Đơn hàng của bạn đã được tiếp nhận và sẽ sớm được xử lý.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    </div>
  );
}
