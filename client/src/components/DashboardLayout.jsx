import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "../styles/dashboard.css";

function DashboardLayout({ role, title, children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar role={role} />
      <div className="dashboard-main">
        <Header title={title} />
        <div className="dashboard-content">{children}</div>
      </div>
    </div>
  );
}

export default DashboardLayout;