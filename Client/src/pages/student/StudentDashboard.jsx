import { SignedIn, UserButton, useUser } from "@clerk/clerk-react";
import React from "react";

const StudentDashboard = () => {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 p-6">
      
      {/* Header */}
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg p-6 mb-6 flex items-center justify-between border border-white">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700">
            Welcome, {user.firstName}
          </h1>
          <p className="text-gray-600 mt-1">
            Keep track of your learning progress
          </p>
        </div>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transform transition">
          <h2 className="text-sm opacity-90">Enrolled Courses</h2>
          <p className="text-2xl font-bold mt-1">5</p>
        </div>

        <div className="bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transform transition">
          <h2 className="text-sm opacity-90">Pending Assignments</h2>
          <p className="text-2xl font-bold mt-1">3</p>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transform transition">
          <h2 className="text-sm opacity-90">Completed Lessons</h2>
          <p className="text-2xl font-bold mt-1">42</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg p-6 border border-white">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition shadow-md hover:scale-105 transform">
            View Assignments
          </button>
          <button className="flex-1 px-6 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition shadow-md hover:scale-105 transform">
            Join Class
          </button>
          <button className="flex-1 px-6 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition shadow-md hover:scale-105 transform">
            View Progress
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
