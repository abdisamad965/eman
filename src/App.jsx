import { Routes, Route, Navigate } from "react-router-dom";
import AppPublic from "./AppPublic.jsx";
import Login from "./pages/Login.jsx";
import AppPOS from "./AppPOS.jsx";

export default function App() {
  return (
    <Routes>
      {/* ✅ Public website */}
      <Route path="/" element={<AppPublic />} />

      {/* ✅ Login page */}
      <Route path="/login" element={<Login />} />

      {/* ✅ POS dashboard */}
      <Route path="/pos" element={<AppPOS />} />

      {/* ✅ Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
