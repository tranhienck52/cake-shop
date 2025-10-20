import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const token = localStorage.getItem("jwt") || sessionStorage.getItem("jwt");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  if (!token) return <Navigate to="/login" replace />;
  if (!userInfo || userInfo.role !== "ADMIN") {
    return <Navigate to="/userPage" replace />;
  }
  return children;
}
