import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import banner1 from "../../../assets/home_bannerslider_1_picture.jpg";
import banner2 from "../../../assets/home_bannerslider_2_picture.jpg";
import banner3 from "../../../assets/home_bannerslider_3_picture.jpg";
import banner4 from "../../../assets/home_bannerslider_4_picture.jpg";

function HeroBanner() {
  const slides = [banner1, banner2, banner3, banner4];
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const paginationRef = useRef(null);

  return (
    <div className="relative pb-16 pt-24">
      <Swiper
        onBeforeInit={(swiper) => {
          // Trì hoãn gán ref để đảm bảo đã có DOM
          setTimeout(() => {
            if (
              swiper.params &&
              swiper.params.pagination &&
              paginationRef.current &&
              prevRef.current &&
              nextRef.current
            ) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;

              swiper.navigation.init();
              swiper.navigation.update();

              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          });
        }}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        speed={1500}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        modules={[Autoplay, Pagination, Navigation]}
        className="heroSection"
      >
        {slides.map((src, index) => (
          <SwiperSlide key={index}>
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination và Navigation */}
      <div className="flex justify-center items-center mt-6 space-x-4">
        <div className="flex items-center space-x-2">
          <div
            ref={prevRef}
            className="custom-prev text-lg px-2 py-1 rounded text-gray-600 hover:text-[#E08282] cursor-pointer"
          >
            &#10094;
          </div>
          <div
            ref={paginationRef}
            className="custom-pagination flex items-center gap-1 [&>span]:cursor-pointer"
          />
          <div
            ref={nextRef}
            className="custom-next text-lg px-2 py-1 rounded text-gray-600 hover:text-[#E08282] cursor-pointer"
          >
            &#10095;
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;
