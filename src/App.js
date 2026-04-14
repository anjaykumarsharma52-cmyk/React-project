import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Default Route */}
        <Route path="/" element={<Dashboard />} />

        {/* ✅ Optional (direct access) */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ✅ Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;