import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) return;

    const role = localStorage.getItem("userRole");

    // move role from localStorage to Clerk metadata if present
    if (role) {
      user.update({
        publicMetadata: { role: role },
      });
    }

    localStorage.removeItem("userRole");

    if (user.publicMetadata?.role) {
      navigate(
        user.publicMetadata.role === "student"
          ? "/student-dashboard"
          : "/teacher-dashboard"
      );
      return;
    }

    if (role === "student") navigate("/student-dashboard");
    if (role === "teacher") navigate("/teacher-dashboard");
  }, [user, isLoaded, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-indigo-700 mb-4">
          Welcome to Smart School
        </h1>
        <p className="text-gray-600 mb-6">
          Please sign in to continue to your dashboard
        </p>

        {/* Sign-In UI */}
        <SignedOut>
          <SignInButton>
            <button className=" cursor-pointer w-full px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition shadow-md">
              Sign In / Sign Up
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <p className=" cusor-pointer text-gray-700 mb-4">You are signed in as:</p>
          <UserButton />
        </SignedIn>
      </div>
    </div>
  );
}

export default SignUp;
