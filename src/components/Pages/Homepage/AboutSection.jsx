// import React from "react";
// import heroImage from "../assets/cake-hero.jpg"; // Thay bằng ảnh của bạn

// const AboutSection = () => {
//   return (
//     <section className="flex flex-col md:flex-row h-[700px] md:h-[1000px]">
//   {/* Left Content */}
//   <div className="md:w-1/2 h-full bg-[#464b38] text-white flex items-center justify-center px-8 py-20">
//     <div className="max-w-md">
//       <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
//         Uncover the difference <br />
//         in our herbal magic
//       </h1>
//       <p className="text-sm md:text-base mb-6 text-gray-200">
//         We specialize in crafting high potency liquid extracts, extract powders and
//         tea's that are produced with certified organic or wildcrafted ingredients.
//       </p>
//       <button className="bg-[#e4e1ff] text-[#464b38] text-sm font-semibold px-5 py-2 cursor-pointer rounded-full hover:bg-[#d3cfff] transition-colors">
//         OUR STORY
//       </button>
//     </div>
//   </div>

//   {/* Right Image */}
//   <div className="md:w-1/2 h-full">
//     <img
//       src={heroImage}
//       alt="Herbal Tea Setup"
//       className="w-full h-full object-cover"
//     />
//   </div>
// </section>
//   );
// };

// export default AboutSection;

import React, { useRef, useEffect } from "react";
import heroImage from "../../../assets/cake-hero.jpg";
import { motion, useAnimation, useInView } from "framer-motion";
import { Parallax } from "react-parallax";
import { Link } from "react-router-dom";

const AboutSection = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={fadeUp}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col md:flex-row h-[700px] md:h-[1000px]"
    >
      {/* Left Content */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="md:w-1/2 h-full bg-[#9c5136] text-white flex items-center justify-center px-8 py-20"
      >
        <div className="max-w-md">
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif mb-6 leading-tight"
          >
            Khởi nguồn với niềm đam mê <br />
            và tình yêu dành cho bánh trái
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base mb-6 text-gray-200"
          >
            Chúng tôi chú trọng vào việc tìm kiếm nguồn nguyên liệu đầu vào chất
            lượng, kết hợp với tay nghề điêu luyện của những người thợ tài hoa
            để mang đến những sản phẩm hoàn hảo nhất, đáp ứng gu thưởng thức của
            khách hàng.
          </motion.p>
          <motion.button
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#e4e1ff] text-[#464b38] text-sm font-semibold px-5 py-2 cursor-pointer rounded-full hover:bg-[#d3cfff] transition-colors"
          >
            <Link to="/gioi-thieu">Về chúng tôi</Link>
          </motion.button>
        </div>
      </motion.div>

      {/* Right Image with Parallax */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="md:w-1/2 h-full"
      >
        <Parallax bgImage={heroImage} strength={500} className="h-full">
          <div className="h-full" />
        </Parallax>
      </motion.div>
    </motion.section>
  );
};

export default AboutSection;
