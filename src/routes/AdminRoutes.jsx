// src/routes/AdminRoutes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import AdminPanel from "../admin/AdminPanel";
import Dashboard from "../admin/Dashboard";

export default function AdminRoutes() {
  const isAdmin = true; // เปลี่ยนเป็น logic ตรวจสิทธิ์จริง

  if (!isAdmin) return <Navigate to="/" />;

  return (
    <Routes>
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/panel" element={<AdminPanel />} />
    </Routes>
  );
}
// src/routes/AdminRoutes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import AdminPanel from "../admin/AdminPanel";
import Dashboard from "../admin/Dashboard";

export default function AdminRoutes() {
  const isAdmin = true; // เปลี่ยนเป็น logic ตรวจสิทธิ์จริง

  if (!isAdmin) return <Navigate to="/" />;

  return (
    <Routes>
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/panel" element={<AdminPanel />} />
    </Routes>
  );
}