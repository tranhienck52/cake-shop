import React from "react";
import aboutPage from "../../../assets/about-page.jpg";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-10 max-w-7xl mx-auto mt-24">
      {/* Breadcrumb */}
      <nav className="text-gray-600 text-sm mb-6">
        <ol className="flex space-x-2">
          <li>
            <Link to="/" className="hover:text-[#9c5136]">
              Trang chủ
            </Link>
          </li>
          <li>/</li>
          <li>Giới thiệu</li>
        </ol>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Text */}
        <div className="bg-[#fffaf5] p-8 rounded-3xl shadow-sm flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Chào mừng bạn đến với SugarTown!
          </h1>
          <div className="border-l-2 border-yellow-400 pl-4 space-y-4 text-gray-700 leading-relaxed">
            <p>
              Đây là “ngôi nhà nhỏ” của chúng mình, chắt chiu từ niềm yêu dành
              cho bánh trái, sự đam mê với hương vị và lòng chân thành được lan
              toả những điều ngọt ngào nhất đến bạn. Ở đây, bạn có thể tìm thấy
              những “đứa con tinh thần” của chúng mình hiện diện rực rỡ và sống
              động qua từng sản phẩm chỉn chu và tâm huyết.
            </p>
            <p>
              Ở đây, dù chỉ là một cuộc dạo chơi vô tình hay tìm kiếm có chủ
              đích, chúng mình mong bạn sẽ luôn cảm thấy dễ chịu, hân hoan và
              chọn được những hương vị thật êm ái để nuông chiều bản thân hoặc
              sẽ chia cùng người thương quý.
            </p>
            <p>
              Chúc bạn có những phút thảnh thơi trong “ngôi nhà hương vị” này và
              tận hưởng hành trình khám phá thú vị của riêng mình, bạn nhé!
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="rounded-3xl overflow-hidden shadow">
          <img
            src={aboutPage}
            alt="Bakery"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
