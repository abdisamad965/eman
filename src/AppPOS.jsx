import { useState } from "react";
import POSSidebar from "./components/POSSidebar";
import POSTopbar from "./components/POSTopbar";
import POSPage from "./pages/POSPage";
import DailyReport from "./pages/DailyReport";

export default function AppPOS() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-[#fff8f5]">
      {/* Sidebar */}
      <POSSidebar open={sidebarOpen} toggle={() => setSidebarOpen((s) => !s)} />

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        <POSTopbar toggleSidebar={() => setSidebarOpen((s) => !s)} />

        <main className="flex-1 overflow-auto p-6">
          <POSPage />
        </main>
      </div>
    </div>
  );
}
