import React, { useState, useEffect, useRef } from "react";
import { FaSearch } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import logo from "../../assets/logo1.png";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { FaChevronDown } from "react-icons/fa";

function Navbar() {
  const { userInfo, setUserInfo } = useAuth();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [openMenu, setOpenMenu] = useState(false);
  const { cartCount } = useCart();
  const dropdownRef = useRef(null);

  const menu = [
    { label: "TRANG CHỦ", href: "/" },
    { label: "SẢN PHẨM", href: "/danh-muc-san-pham/tat-ca-san-pham" },
    { label: "LIÊN HỆ", href: "/lien-he" },
    { label: "GIỚI THIỆU", href: "/userPage" },
  ];

  // Ẩn navbar khi scroll xuống
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`bg-white text-[#9c5136] py-6 border-b border-gray-200 shadow-md top-0 z-50 w-full transition-transform duration-300 fixed ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="w-full max-w-[1500px] mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-3xl font-bold">
            <Link to="/">
              <img
                src={logo}
                alt="logo"
                className="h-12 object-contain transform scale-160"
              />
            </Link>
          </div>

          {/* Menu */}
          <nav className="flex-1">
            <ul className="flex justify-center gap-14 text-base font-normal">
              {menu.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.href}
                    className="relative inline-block group text-[#9c5136]"
                  >
                    {item.label}
                    <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#9c5136] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Search + User + Cart */}
          <div className="flex items-center gap-6">
            {/* User Info */}
            {!userInfo || !userInfo.fullName ? (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  className="px-3 py-1 rounded-lg bg-[#9c5136] text-white hover:bg-[#7d3d28]"
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1 rounded-lg border border-[#9c5136] text-[#9c5136] hover:bg-[#fcebe7]"
                >
                  Đăng ký
                </Link>
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                {/* Avatar + Name */}
                <button
                  onClick={() => setOpenMenu(!openMenu)}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  <div className="w-10 h-10 rounded-full bg-[#9c5136] text-white flex items-center justify-center text-lg font-bold shadow-md">
                    {userInfo.fullName.charAt(0)}
                  </div>
                  <span className="font-medium text-[#9c5136] cursor-pointer">
                    {userInfo.fullName}
                  </span>
                  <FaChevronDown
                    className={`transition-transform cursor-pointer duration-300 ${
                      openMenu ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                {/* Dropdown */}
                {openMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg py-2">
                    <Link
                      to="/userPage"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setOpenMenu(false)}
                    >
                      Tài khoản
                    </Link>
                    {/* <Link
                      to="/don-hang"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setOpenMenu(false)}
                    >
                      Đơn hàng
                    </Link> */}
                  </div>
                )}
              </div>
            )}

            {/* Search */}
            <div className="text-[#9c5136] hover:opacity-80">
              <Link to="/tim-kiem">
                <FaSearch className="cursor-pointer" size={24} />
              </Link>
            </div>

            {/* Cart */}
            <div className="relative inline-block">
              <Link
                to="/gio-hang"
                className="text-[#9c5136] hover:opacity-80 text-[40px]"
              >
                <TiShoppingCart size={32} />
              </Link>

              <span className="absolute -top-2 -right-2 bg-[#9c5136] text-white text-[14px] font-bold min-w-[20px] px-1 h-5 flex items-center justify-center rounded-full shadow-md">
                {cartCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
