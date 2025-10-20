// CategoryList.jsx
// import {
//   FaBreadSlice,
//   FaBirthdayCake,
//   FaCookie,
//   FaPizzaSlice,
// } from "react-icons/fa";
// import { GiCakeSlice } from "react-icons/gi";
// import { RiDrinksFill } from "react-icons/ri";

// const categories = [
//   {
//     label: "Bánh nướng",
//     icon: <FaBreadSlice size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Bánh lạnh",
//     icon: <GiCakeSlice size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Bánh cookies",
//     icon: <FaCookie size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Bánh kem",
//     icon: <FaBirthdayCake size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Đồ uống",
//     icon: <RiDrinksFill size={72} className="text-[#E08282]" />,
//   },
// ];

// export default function CategoryList() {
//   return (
//     <div className="mx-auto pt-24 pb-24 bg-yellow-50">
//       <div className="max-w-7xl mx-auto">
//         <div>
//           <h2 className="text-3xl font-bold text-center mb-10 text-[#E08282]">
//             Danh mục sản phẩm
//           </h2>
//         </div>
//         <div className="pb-10">
//           <div className="max-w-7xl mx-auto w-full">
//             <div className="flex flex-wrap justify-center gap-35">
//               {categories.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex flex-col items-center justify-center text-center hover:text-[#E08282] transition cursor-pointer pt-4 hover:scale-105"
//                 >
//                   <div className="w-36 h-36 flex items-center justify-center rounded-full border border-gray-300 hover:shadow-md transition text-3xl">
//                     {item.icon}
//                   </div>
//                   <span className="text-base mt-3">{item.label}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import {
//   FaBreadSlice,
//   FaBirthdayCake,
//   FaCookie,
// } from "react-icons/fa";
// import { GiCakeSlice } from "react-icons/gi";
// import { RiDrinksFill } from "react-icons/ri";
// import { motion, useAnimation } from "framer-motion";
// import { useEffect, useRef } from "react";
// import { useInView } from "framer-motion";

// const categories = [
//   {
//     label: "Bánh nướng",
//     icon: <FaBreadSlice size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Bánh lạnh",
//     icon: <GiCakeSlice size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Bánh cookies",
//     icon: <FaCookie size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Bánh kem",
//     icon: <FaBirthdayCake size={72} className="text-[#E08282]" />,
//   },
//   {
//     label: "Đồ uống",
//     icon: <RiDrinksFill size={72} className="text-[#E08282]" />,
//   },
// ];

// const CategoryItem = ({ icon, label, delay }) => {
//   const controls = useAnimation();
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true });

//   useEffect(() => {
//     if (inView) {
//       controls.start("visible");
//     }
//   }, [inView, controls]);

//   return (
//     <motion.div
//       ref={ref}
//       initial="hidden"
//       animate={controls}
//       transition={{ duration: 0.6, delay }}
//       variants={{
//         hidden: { opacity: 0, y: 50 },
//         visible: { opacity: 1, y: 0 },
//       }}
//       className="flex flex-col items-center justify-center text-center hover:text-[#E08282] transition cursor-pointer pt-4 hover:scale-105"
//     >
//       <div className="w-36 h-36 aspect-square flex items-center justify-center rounded-full border border-gray-300 hover:shadow-md transition text-3xl">
//         {icon}
//       </div>
//       <span className="text-base mt-3">{label}</span>
//     </motion.div>
//   );
// };

// export default function CategoryList() {
//   return (
//     <div className="mx-auto pt-24 pb-24 bg-yellow-50">
//       <div className="max-w-7xl mx-auto">
//         <div>
//           <motion.h2
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-3xl font-bold text-center mb-10 text-[#E08282]"
//           >
//             Danh mục sản phẩm
//           </motion.h2>
//         </div>
//         <div className="pb-10">
//           <div className="max-w-7xl mx-auto w-full">
//             <div className="flex flex-wrap justify-center gap-35">
//               {categories.map((item, index) => (
//                 <CategoryItem
//                   key={index}
//                   icon={item.icon}
//                   label={item.label}
//                   delay={index * 0.2}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { getAllCategories } from "../../../api/categoryApi";
import { categoryIcons } from "./CategoryIcons";
import { Link } from "react-router-dom";

const CategoryItem = ({ icon, label, delay }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) controls.start("visible");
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
      className="flex flex-col items-center justify-center text-center hover:text-[#E08282] transition cursor-pointer pt-4 hover:scale-105"
    >
      <div className="w-36 h-36 flex items-center justify-center rounded-full border border-gray-300 hover:shadow-md transition text-3xl">
        {icon}
      </div>
      <span className="text-base mt-3">{label}</span>
    </motion.div>
  );
};

export default function CategoryList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAllCategories();
      setCategories(data);
    };
    fetchData();
  }, []);

  return (
    <div className="mx-auto pt-24 pb-24 bg-yellow-50">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-10 text-[#E08282]"
        >
          Danh mục sản phẩm
        </motion.h2>

        <div className="pb-10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-wrap justify-center gap-35">
              {categories.map((item, index) => (
                <Link to={`/danh-muc-san-pham/${item.slug}`}>
                  <CategoryItem
                    key={item.id}
                    icon={categoryIcons[item.slug]}
                    label={item.categoryName}
                    delay={index * 0.2}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
