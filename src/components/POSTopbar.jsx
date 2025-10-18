import React, { useEffect, useState } from "react";

export default function POSTopbar() {
  const [time, setTime] = useState(new Date());
  const user = JSON.parse(localStorage.getItem("pos_user") || "{}");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center bg-[#f7f2ed] p-4 border-b border-gray-300">
      <h1 className="text-xl font-semibold text-[#13643B]">
        Beauty Lounge POS
      </h1>

      <div className="text-right text-sm text-gray-600">
        <div>{user.name || "No Staff Logged In"}</div>
        <div>{time.toLocaleTimeString()}</div>
      </div>
    </div>
  );
}
