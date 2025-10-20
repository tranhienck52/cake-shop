import { FaTruck, FaLeaf } from "react-icons/fa";
import { GiCupcake } from "react-icons/gi";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const ShopHighlights = () => {
  const features = [
    {
      icon: <GiCupcake className="text-2xl text-[#e08282]" />,
      title: "Bánh tươi mỗi ngày",
      description: "Làm mới mỗi sáng – luôn đảm bảo độ mềm và hương vị thuần túy.",
    },
    {
      icon: <FaTruck className="text-2xl text-[#e08282]" />,
      title: "Miễn phí giao hàng",
      description: "Áp dụng cho đơn từ 500.000đ – giao nhanh trong nội thành.",
    },
    {
      icon: <FaLeaf className="text-2xl text-[#e08282]" />,
      title: "Nguyên liệu cao cấp",
      description: "Sử dụng bơ, sữa và nguyên liệu chọn lọc từ nhà cung cấp uy tín.",
    },
  ];

  return (
    <div className="mx-auto bg-red-100">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 py-10 max-w-7xl mx-auto">
        {features.map((item, index) => (
          <FeatureItem key={index} icon={item.icon} title={item.title} description={item.description} delay={index * 0.2} />
        ))}
      </div>
    </div>
  );
};

// Tách riêng từng item để áp dụng animation riêng
const FeatureItem = ({ icon, title, description, delay }) => {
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
      className="flex items-center gap-4 text-center md:text-left"
    >
      <div className="w-12 aspect-square flex items-center justify-center rounded-full border border-gray-300">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-lg">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};

export default ShopHighlights;

