import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";
import { getProductsByPage } from "../../../api/productApi";
import ProductCard from "../../ProductCard";
import { Link } from "react-router-dom";

const tabs = [
  { label: "Mới", key: "new" },
  { label: "Giảm giá", key: "sale" },
  // { label: "Bán chạy", key: "bestseller" },
];

// Wrapper hiệu ứng chung
const MotionWrapper = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      transition={{ duration: 0.6, delay }}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      {children}
    </motion.div>
  );
};

// ProductCard có hiệu ứng riêng
const MotionProductCard = ({ product, index }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <ProductCard product={product} />
    </motion.div>
  );
};

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("new");
  const [products, setProducts] = useState([]);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const paginationRef = useRef(null);

  // Gọi API mỗi khi đổi tab
  useEffect(() => {
    const fetchData = async () => {
      try {
        let slug;
        if (activeTab === "new") slug = "tat-ca-san-pham";
        else if (activeTab === "sale") slug = "banh-nuong";
        else slug = "tat-ca-san-pham";

        const res = await getProductsByPage(0, 6, slug);

        console.log("API Response:", res);

        // ✅ Chuẩn hóa dữ liệu
        const mapped = (res.content).map((p, i) => ({
          id: p.id,
          name: p.productname,
          image: p.img,
          price: p.promotionalPrice,
          originalPrice: p.originalPrice,
          sizes:
            p.productSizes?.map((s) => ({
              id: s.id,
              label: s.label,
              price: s.promotionalPrice,
              originalPrice: s.originalPrice,
              quantity: s.quantity,
            })) || [],
          slug: p.slug,
          isNew: p.isNew,
          description: p.description,
          categoryName: p.category?.categoryName || "",
        }));

        setProducts(mapped);
      } catch (error) {
        console.error("Lỗi load sản phẩm:", error);
      }
    };

    fetchData();
  }, [activeTab]);

  return (
    <div className="rounded-xl shadow-md mx-auto pt-24 pb-24">
      <div className="max-w-7xl mx-auto">
        <MotionWrapper delay={0}>
          <h2 className="text-3xl font-bold text-center mb-10 text-[#E08282]">
            Sản phẩm nổi bật
          </h2>
        </MotionWrapper>

        <MotionWrapper delay={0.1}>
          <div className="flex justify-between items-center mb-10">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 py-1 cursor-pointer text-sm rounded-full border
              ${
                activeTab === tab.key
                  ? "bg-[#3c2e14] text-white border-[#3c2e14]"
                  : "bg-white text-[#3c2e14] border-[#3c2e14]/30"
              }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <Link
              to="/danh-muc-san-pham/tat-ca-san-pham"
              className="text-sm px-4 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-full font-medium flex items-center gap-1"
            >
              Xem tất cả <span className="ml-1">↗</span>
            </Link>
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={32}
              slidesPerView={1}
              loop={true}
              pagination={{ clickable: true, el: paginationRef.current }}
              navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
              onBeforeInit={(swiper) => {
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
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 },
              }}
              className="pb-16"
            >
              {products.map((product, index) => (
                <SwiperSlide key={product.id || index}>
                  <MotionProductCard product={product} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>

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
        </MotionWrapper>
      </div>
    </div>
  );
}
