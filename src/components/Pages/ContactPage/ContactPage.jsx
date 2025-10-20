import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState("flagship");

  return (
    <div className="bg-white min-h-screen px-6 mt-34">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-gray-600 text-sm">
          <ol className="flex space-x-2">
            <li>
              <Link to="/" className="hover:text-[#9c5136]">
                Trang chủ
              </Link>
            </li>
            <li>/</li>
            <li>Liên hệ</li>
          </ol>
        </nav>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          SUGARTOWN XIN CHÀO!
        </h1>

        {/* Tabs */}
        {/* <div className="flex space-x-6 border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab("flagship")}
            className={`pb-2 text-lg font-medium ${
              activeTab === "flagship"
                ? "text-red-600 border-b-2 border-red-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            The 350F Flagship
          </button>
          <button
            onClick={() => setActiveTab("togo")}
            className={`pb-2 text-lg font-medium ${
              activeTab === "togo"
                ? "text-red-600 border-b-2 border-red-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            The 350F To Go
          </button>
        </div> */}

        {/* Content */}

        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Địa chỉ Hồ Chí Minh
          </h2>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start space-x-3">
              <FaMapMarkerAlt className="w-5 h-5 text-red-600 mt-1" />
              <span>Lầu 5 Saigon Centre, 65 Lê Lợi, Phường Sài Gòn, TP.HCM</span>
            </li>
            <li className="flex items-start space-x-3">
              <FaMapMarkerAlt className="w-5 h-5 text-red-600 mt-1" />
              <span>07-09 Hoa Phượng, Phường Cầu Kiệu, TP.HCM</span>
            </li>
            <li className="flex items-start space-x-3">
              <FaMapMarkerAlt className="w-5 h-5 text-red-600 mt-1" />
              <span>69A Xuân Thủy, Phường An Khánh, TP.HCM</span>
            </li>
            <li className="flex items-center space-x-3">
              <FaPhoneAlt className="w-5 h-5 text-red-600" />
              <span>1800 8287</span>
            </li>
            <li className="flex items-center space-x-3">
              <FaEnvelope className="w-5 h-5 text-red-600" />
              <span>contact@sugatown.com</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
