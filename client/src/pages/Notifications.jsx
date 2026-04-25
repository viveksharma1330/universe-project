import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

function Notifications() {
  const role = (localStorage.getItem("role") || "").toLowerCase();
  const layoutRole = role === "teacher" ? "teacher" : "student";

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/notifications", {
          headers: {
            Authorization: "Bearer " + token,
          },
        });

        const data = await response.json();
        setNotifications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.log(err);
      }
    };

    loadNotifications();
  }, []);

  return (
    <DashboardLayout role={layoutRole} title="Notifications">
      
      <div style={{ padding: "30px" }}>

        {/* HEADER */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px"
        }}>
          <h2 style={{
            fontSize: "24px",
            fontWeight: "600",
            color: "#0f172a"
          }}>
            🔔 Notifications
          </h2>

          <div style={{
            background: "#2563eb",
            color: "white",
            padding: "8px 14px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "500"
          }}>
            {notifications.length} New
          </div>
        </div>

        {/* EMPTY STATE */}
        {notifications.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "60px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.4)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
          }}>
            <p style={{ fontSize: "18px", color: "#64748b" }}>
              No notifications yet
            </p>
          </div>
        ) : (

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px"
          }}>
            
            {notifications.map((item) => (
              
              <div
                key={item._id}
                style={{
                  padding: "24px",
                  borderRadius: "20px",

                  // GLASS EFFECT
                  background: "rgba(255,255,255,0.75)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.4)",

                  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
                  transition: "all 0.25s ease",
                  cursor: "pointer"
                }}

                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 30px rgba(0,0,0,0.08)";
                }}
              >

                {/* MESSAGE */}
                <div style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "#0f172a",
                  lineHeight: "1.5"
                }}>
                  {item.message}
                </div>

                {/* SENDER */}
                <div style={{
                  marginTop: "12px",
                  fontSize: "15px",
                  color: "#2563eb"
                }}>
                  👤 {item.senderID?.name || "Unknown"}{" "}
                  <span style={{ color: "#64748b" }}>
                    ({item.senderID?.uniqueID || "N/A"})
                  </span>
                </div>

                {/* TIME */}
                <div style={{
                  marginTop: "8px",
                  fontSize: "14px",
                  color: "#94a3b8"
                }}>
                  🕒 {new Date(item.createdAt).toLocaleString()}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Notifications;