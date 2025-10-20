import { Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function LayoutRoot() {
  const [userInfo, setUserInfo] = useState(
    JSON.parse(localStorage.getItem("userInfo")) ||
      JSON.parse(sessionStorage.getItem("userInfo")) ||
      null
  );
  const location = useLocation();

  // Khi userInfo thay đổi, đồng bộ với localStorage
  useEffect(() => {
  if (location.pathname.startsWith("/rspassbyemail")) return; // Không lưu nếu ở trang admin
    if (userInfo) {
      localStorage.setItem("userInfo", JSON.stringify(userInfo));
    } else {
      localStorage.removeItem("userInfo");
      sessionStorage.removeItem("userInfo");
    }
  }, [userInfo]);

  return (
    <>
      <Outlet context={{ userInfo, setUserInfo }} />
    </>
  );
}
