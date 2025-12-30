import React from "react";
import { Navigate } from "react-router-dom";

const TeacherProtection = () => {
  const role = localStorage.getItem("userRole");

  if (role !== "teacher") {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;

};

export default TeacherProtection;
