import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

/* Student Pages */
import StudentDashboard from "./pages/student/StudentDashboard";
import Subjects from "./pages/student/Subjects";
import Assignments from "./pages/student/Assignments";
import SubmitAssignment from "./pages/student/SubmitAssignment";
import Attendance from "./pages/student/Attendance";
import Faculty from "./pages/student/Faculty";
import Timetable from "./pages/student/Timetable";
import Teachers from "./pages/student/Teachers";
import Marks from "./pages/student/Marks";
import SubjectMaterials from "./pages/student/SubjectMaterials";

/* Teacher Pages */
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import MySubjects from "./pages/teacher/MySubjects";
import CreateAssignment from "./pages/teacher/CreateAssignment";
import Submissions from "./pages/teacher/Submissions";
import AttendanceTeacher from "./pages/teacher/AttendanceTeacher";
import Announcements from "./pages/teacher/Announcements";
import MarksUpload from "./pages/teacher/MarksUpload";
import TermAssessment from "./pages/teacher/TermAssessment";


/* Shared Pages */
import Messages from "./pages/Messages";
import Notifications from "./pages/Notifications";

function AdminDashboard() {
  return <h2 style={{ padding: "20px" }}>Admin Dashboard Coming Soon...</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* STUDENT */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/subjects" element={<Subjects />} />
        <Route path="/student/assignments" element={<Assignments />} />
        <Route path="/student/submit" element={<SubmitAssignment />} />
        <Route path="/student/attendance" element={<Attendance />} />
        <Route path="/student/Faculty" element={<Faculty />} />
        <Route path="/student/messages" element={<Messages />} />
        <Route path="/student/notifications" element={<Notifications />} />
        <Route path="/student/timetable" element={<Timetable />} />
        <Route path="/student/teachers" element={<Teachers />} />
        <Route path="/student/marks" element={<Marks />} />
        <Route path="/subjects/:subject" element={<SubjectMaterials />} />

        {/* TEACHER */}
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/teacher/subjects" element={<MySubjects />} />
        <Route path="/teacher/create-assignment" element={<CreateAssignment />} />
        <Route path="/teacher/submissions" element={<Submissions />} />
        <Route path="/teacher/attendance" element={<AttendanceTeacher />} />
        <Route path="/teacher/announcements" element={<Announcements />} />
        <Route path="/teacher/messages" element={<Messages />} />
        <Route path="/teacher/ta" element={<TermAssessment />} />

        {/* ✅ FIXED ROUTES */}
        <Route path="/teacher/marks" element={<MarksUpload />} />
        <Route path="/teacher/upload-marks" element={<MarksUpload />} /> 

        {/* ADMIN */}
        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;