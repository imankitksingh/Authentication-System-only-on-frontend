import { SignedIn, UserButton, useUser } from "@clerk/clerk-react";

const TeacherDashboard = () => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Welcome to Teacher's Dashboard, {user.firstName}
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your classes, students, and assignments
          </p>
        </div>

        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-600 text-sm">Total Students</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">120</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-600 text-sm">Active Classes</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">6</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-600 text-sm">Assignments</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">18</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Quick Actions
        </h2>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-5 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
            Create Assignment
          </button>

          <button className="px-5 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition">
            View Students
          </button>

          <button className="px-5 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition">
            Manage Classes
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
