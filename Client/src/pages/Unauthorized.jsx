import React from "react";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-red-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">
        <h1 className="text-6xl font-bold text-red-600 mb-4">403</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Unauthorized</h2>
        <p className="text-gray-500 mb-6">
          You do not have permission to access this page.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition shadow-md"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
