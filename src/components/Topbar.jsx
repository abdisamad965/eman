import { Menu } from "lucide-react";
import { useState, useEffect } from "react";

export default function Topbar({ toggleSidebar }) {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-white shadow-md flex justify-between items-center p-4">
      <button className="md:hidden text-[#13643B]" onClick={toggleSidebar}>
        <Menu size={26} />
      </button>
      <h2 className="text-xl font-semibold text-[#13643B]">
        Beauty Lounge POS
      </h2>
      <div className="flex items-center space-x-4">
        <span className="text-gray-700">{time}</span>
        <div className="w-8 h-8 bg-[#B08C42] rounded-full"></div>
      </div>
    </header>
  );
}
