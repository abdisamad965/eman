import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StaffLogin() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [passcode, setPasscode] = useState("");

  const staffList = [
    { name: "Admin", passcode: "1111", role: "Admin" },
    { name: "Amina", passcode: "2222", role: "Stylist" },
    { name: "John", passcode: "3333", role: "Barber" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    const staff = staffList.find(
      (s) => s.name === name && s.passcode === passcode
    );
    if (staff) {
      localStorage.setItem("pos_user", JSON.stringify(staff));
      navigate("/pos/dashboard");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#f7f2ed]">
      <div className="bg-white shadow-xl rounded-xl p-8 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#13643B]">
          Staff Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded-md focus:outline-[#13643B]"
          />

          <input
            type="password"
            placeholder="Passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="border p-2 rounded-md focus:outline-[#13643B]"
          />

          <button
            type="submit"
            className="bg-[#13643B] text-white p-2 rounded-md hover:bg-[#0e5031] transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
