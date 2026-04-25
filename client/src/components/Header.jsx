import React from "react";

function Header({ title }) {
  const userName = localStorage.getItem("userName") || "User";

  return (
    <div className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p className="welcome-text">Welcome back, {userName}</p>
      </div>

      <div className="header-right">
        <span className="notification-bell">🔔</span>
        <div className="profile-badge">{userName.charAt(0).toUpperCase()}</div>
      </div>
    </div>
  );
}

export default Header;