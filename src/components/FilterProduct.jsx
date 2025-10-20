// import { useState } from "react";
// import { Disclosure } from "@headlessui/react";
// import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// const FilterProduct = ({ onSortChange }) => {
//   const [sortOption, setSortOption] = useState("Mặc định");

//   const handleChange = (e) => {
//     const value = e.target.value;
//     setSortOption(value);
//     if (onSortChange) onSortChange(value); 
//   };

//   return (
//     <div className="w-full max-w-xs p-4 space-y-6 bg-white rounded text-sm border border-gray-200 shadow">
//       <div className="w-full max-w-md space-y-3">
//         <label className="block mb-4 font-medium text-[#9c5136]">Sắp xếp theo:</label>
//         <select
//           className="w-full px-3 py-2 border border-black rounded"
//           value={sortOption}
//           onChange={handleChange}
//         >
//           <option value="Mặc định">Mặc định</option>
//           <option value="Giá: Tăng dần">Giá: Tăng dần</option>
//           <option value="Giá: Giảm dần">Giá: Giảm dần</option>
//           <option value="Tên: Từ A-Z">Tên: Từ A-Z</option>
//           <option value="Tên: Từ Z-A">Tên: Từ Z-A</option>
//         </select>
//       </div>
//     </div>
//   );
// };

// export default FilterProduct;


import React from "react";

const FilterProduct = ({ collectionSlug, categories, onCategoryChange, onSortChange, sortValue }) => {
  const handleSortChange = (e) => {
    onSortChange(e.target.value);
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Lọc sản phẩm</h3>

      {/* Tùy chọn sắp xếp */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Sắp xếp</label>
        <select
          onChange={handleSortChange}
          value={sortValue} // Sử dụng value thay vì defaultValue để làm controlled component
          className="w-full p-2 border rounded"
        >
          <option value="Mặc định">Mặc định</option>
          <option value="Tên: Từ A-Z">Tên: Từ A-Z</option>
          <option value="Tên: Từ Z-A">Tên: Từ Z-A</option>
          <option value="Giá: Thấp đến Cao">Giá: Thấp đến Cao</option>
          <option value="Giá: Cao đến Thấp">Giá: Cao đến Thấp</option>
        </select>
      </div>
    </div>
  );
};

export default FilterProduct;