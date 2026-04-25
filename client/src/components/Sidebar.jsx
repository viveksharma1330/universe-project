import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();

  const studentMenu = [
    { label: "Dashboard", path: "/student" },
    { label: "Subjects", path: "/student/subjects" },
    { label: "Assignments", path: "/student/assignments" },
    { label: "Submit Assignment", path: "/student/submit" },
    { label: "Attendance", path: "/student/attendance" },
    { label: "Faculty", path: "/student/Faculty" },
    { label: "Marks", path: "/student/marks" },

    

    { label: "Notifications", path: "/student/notifications" },
    { label: "Timetable", path: "/student/timetable" },
  ];

  const teacherMenu = [
    { label: "Dashboard", path: "/teacher" },
    { label: "My Subjects", path: "/teacher/subjects" },
    { label: "Create Assignment", path: "/teacher/create-assignment" },
    { label: "Submissions", path: "/teacher/submissions" },
    { label: "Attendance", path: "/teacher/attendance" },
    { label: "Upload Marks", path: "/teacher/marks" },
    { label: "Term Assessment", path: "/teacher/ta" },
    { label: "Announcements", path: "/teacher/announcements" },

  ];

  const menu = role === "teacher" ? teacherMenu : studentMenu;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">UniVerse</h2>

      <ul>
        {menu.map((item) => (
          <li
            key={item.path}
            className={location.pathname === item.path ? "active-menu" : ""}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </li>
        ))}

        <li className="logout-btn" onClick={handleLogout}>
          Logout
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;