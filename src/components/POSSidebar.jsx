import React from "react";
import { useNavigate } from "react-router-dom";

export default function POSSidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("pos_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("pos_user");
    navigate("/staff-login");
  };

  return (
    <div className="w-64 bg-[#13643B] text-white min-h-screen flex flex-col justify-between">
      <div>
        <h2 className="text-center text-xl font-bold py-6 border-b border-[#0e5031]">
          POS Menu
        </h2>
        <nav className="flex flex-col p-4 gap-2">
          <button
            onClick={() => navigate("/pos/dashboard")}
            className="text-left p-3 rounded-md hover:bg-[#0e5031] transition"
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/pos/sales")}
            className="text-left p-3 rounded-md hover:bg-[#0e5031] transition"
          >
            Sales
          </button>

          {user.role === "Admin" && (
            <button
              onClick={() => navigate("/pos/manage-services")}
              className="text-left p-3 rounded-md hover:bg-[#0e5031] transition"
            >
              Manage Services
            </button>
          )}
        </nav>
      </div>

      <div className="p-4 border-t border-[#0e5031]">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 p-2 rounded-md hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
