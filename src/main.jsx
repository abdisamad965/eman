import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppPublic from "./AppPublic.jsx";
import AppPOS from "./AppPOS.jsx";
import StaffLogin from "./pages/StaffLogin.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public website */}
        <Route path="/" element={<AppPublic />} />

        {/* POS System */}
        <Route path="/pos/*" element={<AppPOS />} />

        {/* Staff Login */}
        <Route path="/staff-login" element={<StaffLogin />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
