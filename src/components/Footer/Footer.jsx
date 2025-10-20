// import { FaEnvelope, FaFacebookF, FaTimes } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="bg-[#e30304] text-white py-12 px-4 bottom-0">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-300">
//         {/* Local section */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-4">LOCAL</h3>
//           <p className="mb-4">
//             Theo dõi Miucake
//           </p>
//           <div className="flex gap-4 text-lg">
//             <FaEnvelope className="hover:text-white" />
//             <FaFacebookF className="hover:text-white" />
//             <FaTimes className="hover:text-white" />
//           </div>
//         </div>

//         {/* Popular categories */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-4">Popular categories</h3>
//           <ul className="space-y-2 underline">
//             <li><a href="#">Bread & Bakery</a></li>
//             <li><a href="#">Dairy & Eggs</a></li>
//             <li><a href="#">Fresh Meals & Pizzas</a></li>
//             <li><a href="#">Fruits & Vegetables</a></li>
//             <li><a href="#">Kitchen Appliances</a></li>
//           </ul>
//         </div>

//         {/* Main Store */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-4">Main Store</h3>
//           <p>
//             13 Champs-Élysées<br />
//             75008 Paris<br />
//             France
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-4">Quick links</h3>
//           <ul className="space-y-2 underline">
//             <li><a href="#">Search</a></li>
//             <li><a href="#">About Us</a></li>
//             <li><a href="#">Delivery</a></li>
//             <li><a href="#">Our stores</a></li>
//           </ul>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import { FaEnvelope, FaFacebookF, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#e08282] text-white py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-white">
        {/* Local section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">SUGARTOWN</h3>
          <p className="mb-4">Theo dõi Sugartown tại</p>
          <div className="flex gap-4 text-lg">
            <FaEnvelope className="hover:text-white" />
            <FaFacebookF className="hover:text-white" />
            <FaTimes className="hover:text-white" />
          </div>
        </div>

        {/* Popular categories */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Danh mục sản phẩm</h3>
          <ul className="space-y-2 underline">
            <li><Link to={"/danh-muc-san-pham/banh-nuong"}>Bánh nướng</Link></li>
            <li><Link to={"/danh-muc-san-pham/banh-lanh"}>Bánh lạnh</Link></li>
            <li><Link to={"/danh-muc-san-pham/banh-cookies"}>Bánh cookies</Link></li>
            <li><Link to={"/danh-muc-san-pham/banh-kem"}>Bánh kem</Link></li>
            <li><Link to={"/danh-muc-san-pham/do-uong"}>Đồ uống</Link></li>
          </ul>
        </div>

        {/* Main Store */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Cửa hàng của chúng tôi</h3>
          <p>
            Lầu 5 Saigon Centre, 65 Lê Lợi,<br />
            Phường Sài Gòn,<br />
            Thành phố Hồ Chí Minh
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Trang phổ biến</h3>
          <ul className="space-y-2 underline">
            <li><Link to={"/tim-kiem"}>Tìm kiếm</Link></li>
            <li><Link to={"/danh-muc-san-pham"}>Danh mục sản phẩm</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
