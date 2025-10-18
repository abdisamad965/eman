import { Link } from "react-router-dom";
import {
  ShoppingBag,
  LayoutDashboard,
  ClipboardList,
  Boxes,
} from "lucide-react";

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <div
      className={`fixed md:static top-0 left-0 h-full w-64 bg-[#13643B] text-white p-5 transform ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold">Beauty Lounge POS</h1>
        <button className="md:hidden text-white" onClick={toggleSidebar}>
          ✕
        </button>
      </div>

      <nav className="space-y-4">
        <Link
          to="/dashboard"
          className="flex items-center space-x-2 hover:text-[#B08C42]"
          onClick={toggleSidebar}
        >
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </Link>

        <Link
          to="/sales"
          className="flex items-center space-x-2 hover:text-[#B08C42]"
          onClick={toggleSidebar}
        >
          <ShoppingBag size={20} /> <span>Sales</span>
        </Link>

        <Link
          to="/inventory"
          className="flex items-center space-x-2 hover:text-[#B08C42]"
          onClick={toggleSidebar}
        >
          <Boxes size={20} /> <span>Inventory</span>
        </Link>

        <Link
          to="/appointments"
          className="flex items-center space-x-2 hover:text-[#B08C42]"
          onClick={toggleSidebar}
        >
          <ClipboardList size={20} /> <span>Appointments</span>
        </Link>
      </nav>
    </div>
  );
}
