import React from "react";
import { useNavigate } from "react-router-dom";

const RoleSelection = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    // save role in localStorage
    localStorage.setItem("userRole", role);
    navigate("/sign-up");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 p-6">
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg p-10 max-w-md w-full text-center border border-white">
        <h1 className="text-3xl font-bold text-indigo-700 mb-8">
          Select Your Role
        </h1>

        <div className="space-y-6">
          <button
            onClick={() => handleRoleSelect("student")}
            className="cursor-pointer w-full py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition transform hover:scale-105 shadow-md"
          >
            Student
          </button>

          <button
            onClick={() => handleRoleSelect("teacher")}
            className="cursor-pointer w-full py-4 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition transform hover:scale-105 shadow-md"
          >
            Teacher
          </button>
        </div>

        <p className="mt-6 text-gray-600 text-sm">
          Choose your role to get started with our platform.
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
