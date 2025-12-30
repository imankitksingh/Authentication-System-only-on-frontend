import { Route, Routes } from "react-router-dom";
import SignUp from "./pages/signup/SignUp.jsx";
import RoleSelection from "./pages/roleSelection/RoleSelection.jsx";
import TeacherDashboard from "./pages/teacher/TeacherDashboard.jsx";
import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import TeacherProtection from "./pages/teacher/TeacherProtection.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route element={<TeacherProtection />}>
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        </Route>
        <Route path="/student-dashboard" element={<StudentDashboard/>} />
        <Route />
        <Route path="/unauthorized" element={<Unauthorized/>}/>
      </Routes>
    </>
  );
}

export default App;
