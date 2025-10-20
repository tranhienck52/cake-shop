// import React from "react";
// import { Link } from "react-router-dom";
// import banhNuong from "../../assets/banh-nuong.png";
// import banhLanh from "../../assets/banh-lanh.png";
// import banhKem from "../../assets/banh-kem.png";
// import banhCookies from "../../assets/banh-cookies.png";
// import doUong from "../../assets/do-uong.png";
// import { getAllCategories } from "../../API/categoryApi";

// export const collections = [
//   {
//     name: "Tất cả sản phẩm",
//     image: banhNuong,
//     slug: "tat-ca-san-pham",
//   },
//   {
//     name: "Bánh nướng",
//     image: banhNuong,
//     slug: "banh-nuong",
//   },
//   {
//     name: "Bánh lạnh",
//     image: banhLanh,
//     slug: "banh-lanh",
//   },
//   {
//     name: "Bánh kem",
//     image: banhKem,
//     slug: "banh-kem",
//   },
//   {
//     name: "Bánh cookies",
//     image: banhCookies,
//     slug: "banh-cookies",
//   },
//   {
//     name: "Đồ uống",
//     image: doUong,
//     slug: "do-uong",
//   },
// ];

// const CollectionsPage = () => {
//   return (
//     <div className="max-w-7xl mx-auto mt-34">
//       {/* Breadcrumb Navigation  */}
//       <nav className="text-gray-600 text-sm">
//         <ol className="flex space-x-2">
//           <li>
//             <Link to="/" className="hover:text-[#9c5136]">
//               Trang chủ
//             </Link>
//           </li>
//           <li>/</li>
//           <li>Danh mục sản phẩm</li>
//         </ol>
//       </nav>

//       <h1 className="text-4xl font-bold mb-10 text-center">
//         Danh mục sản phẩm
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
//         {collections.map((collection) => (
//           <Link
//             to={`/danh-muc-san-pham/${collection.slug}`}
//             key={collection.slug}
//             className="flex flex-col items-center transition duration-300"
//           >
//             <div className="w-full aspect-square bg-white border border-black rounded-xl flex items-center justify-center overflow-hidden hover:shadow-md">
//               <img
//                 src={collection.image}
//                 alt={collection.name}
//                 className="max-w-[80%] max-h-[80%] object-contain"
//               />
//             </div>
//             <div className="mt-4 text-center font-medium text-gray-800">
//               {collection.name}
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CollectionsPage;


import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCategories } from "../../API/categoryApi";
import sandwich from "../../assets/banh-mi-sandwich.png";

const CollectionsPage = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchCategories = async () => {
    const data = await getAllCategories();

    const formatted = data.map((c) => ({
      id: c.id,
      name: c.categoryName,
      slug: c.slug,
      image: c.img
    }));

    // Thêm danh mục "Tất cả sản phẩm" vào đầu danh sách
    const withAll = [
      {
        id: 0,
        name: "Tất cả sản phẩm",
        slug: "tat-ca-san-pham",
        image: sandwich
      },
      ...formatted,
    ];

    setCollections(withAll);
    setLoading(false);
  };

  fetchCategories();
}, []);

  if (loading) {
    return <p className="text-center p-8">Đang tải danh mục...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto mt-34 mb-20">
      {/* Breadcrumb Navigation */}
      <nav className="text-gray-600 text-sm">
        <ol className="flex space-x-2">
          <li>
            <Link to="/" className="hover:text-[#9c5136]">
              Trang chủ
            </Link>
          </li>
          <li>/</li>
          <li>Danh mục sản phẩm</li>
        </ol>
      </nav>

      <h1 className="text-4xl font-bold mb-10 text-center">
        Danh mục sản phẩm
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {collections.map((collection) => (
          <Link
            to={`/danh-muc-san-pham/${collection.slug}`}
            key={collection.id}
            className="flex flex-col items-center transition duration-300"
          >
            <div className="w-full aspect-square bg-white border border-black rounded-xl flex items-center justify-center overflow-hidden hover:shadow-md">
              <img
                src={collection.image}
                alt={collection.name}
                className="max-w-[80%] max-h-[80%] object-contain"
              />
            </div>
            <div className="mt-4 text-center font-medium text-gray-800">
              {collection.name}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CollectionsPage;
