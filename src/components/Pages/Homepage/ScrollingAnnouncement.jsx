import React from "react";
import Marquee from "react-fast-marquee"; 

const messages = [
  "miễn phí vận chuyển cho đơn hàng từ 500k",
  "giảm giá tới 22% cho các sản phẩm mới",
];

const ScrollingAnnouncement = () => {
  return (
    <div className="w-full bg-[#8E0917] h-10 flex items-center">
      <Marquee autoFill={true} speed={50} gradient={false} className="w-full" pauseOnHover={true}>
        {messages.map((message, index) => (
          <div key={index} className="text-white font-semibold text-base mx-4">
            {message}
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default ScrollingAnnouncement;
