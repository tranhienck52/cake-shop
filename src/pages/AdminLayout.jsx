import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100 mt-34">
      <Sidebar />
      <div className="flex-1 p-6 bg-white shadow-md ml-64 mt-34">
        <Outlet />
      </div>
    </div>
  );
}
