import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Submissions() {

const [submissions, setSubmissions] = useState([]);
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");

useEffect(() => {
  loadSubmissions();
}, []);

const loadSubmissions = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/submissions/teacher",
      {
        headers: {
          Authorization: "Bearer " + token
        }
      }
    );

    const data = await response.json();
    setSubmissions(Array.isArray(data) ? data : []);

  } catch (err) {
    console.log(err);
  }
};

/* GROUP BY CLASS */

const grouped = {};

submissions.forEach((s) => {
  const cls = s.studentID?.className || "Unknown";
  if (!grouped[cls]) grouped[cls] = [];
  grouped[cls].push(s);
});

/* SORT CLASSES */

const sortedClasses = Object.keys(grouped).sort((a, b) => {
  const numA = parseInt(a.match(/\d+/)?.[0] || 0);
  const numB = parseInt(b.match(/\d+/)?.[0] || 0);
  return numA - numB;
});

return (

  <DashboardLayout role="teacher" title="Student Submissions">

    <div className="table-section">

      <h2>Submitted Assignments</h2>

      <div style={{
  display: "flex",
  alignItems: "center",
  gap: "10px",              // 👈 controls spacing
  marginBottom: "20px"
}}>

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            background: "#1e293b",
            color: "#fff",
            minWidth: "200px"
          }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            background: "#1e293b",
            color: "#fff"
          }}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Checked">Checked</option>
        </select>

      </div>

      {submissions.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (

        sortedClasses.map((cls) => (

          <div key={cls} style={{ marginBottom: "30px" }}>

            <h3 style={{ marginBottom: "15px", color: "#4da3ff" }}>
              {cls}
            </h3>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "15px"
            }}>

              {grouped[cls]
                .filter((s) => {

                  const name = s.studentID?.name?.toLowerCase() || "";
                  const id = s.studentID?.uniqueID?.toLowerCase() || "";

                  const matchesSearch =
                    name.includes(search.toLowerCase()) ||
                    id.includes(search.toLowerCase());

                  const matchesFilter =
                    filter === "All" || s.status === filter;

                  return matchesSearch && matchesFilter;

                })
                .sort((a, b) =>
                  (a.studentID?.name || "").localeCompare(b.studentID?.name || "")
                )
                .map((s) => (

                <div key={s._id} style={{
                  background: "rgba(30, 41, 59, 0.7)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  padding: "18px",
                  borderRadius: "14px",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
                  position: "relative",
                  transition: "all 0.25s ease"
                }}>

                  {/* STATUS */}
                  <span style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    fontSize: "11px",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    background: s.status === "Checked"
                      ? "rgba(34,197,94,0.15)"
                      : "rgba(250,204,21,0.15)",
                    color: s.status === "Checked" ? "#22c55e" : "#facc15"
                  }}>
                    {s.status === "Checked" ? "✔ Checked" : "⏳ Pending"}
                  </span>

                  <h4>{s.studentID?.name}</h4>

                  <p style={{ fontSize: "12px", color: "#94a3b8" }}>
                    ID: {s.studentID?.uniqueID}
                  </p>

                  <p style={{ color: "#60a5fa" }}>
                    {s.assignmentID?.subjectCode}
                  </p>

                  <p style={{ fontSize: "12px", color: "#cbd5f5", marginBottom: "15px" }}>
                    {s.assignmentID?.title}
                  </p>

                  {/* ACTIONS */}
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>

                    <div style={{ display: "flex", gap: "10px" }}>

                      <a
                        href={`http://localhost:5000/uploads/${s.file}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "#60a5fa", fontSize: "13px" }}
                      >
                        View
                      </a>

                      <button
                        onClick={() => {
                          localStorage.setItem("markStudentID", s.studentID?.uniqueID);
                          localStorage.setItem("markSubject", s.assignmentID?.subjectCode);
                          window.location.href = "/teacher/upload-marks";
                        }}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "#60a5fa",
                          cursor: "pointer",
                          fontSize: "13px"
                        }}
                      >
                        Marks
                      </button>

                    </div>

                    <button
                      onClick={async () => {

                        const token = localStorage.getItem("token");

                        await fetch(`http://localhost:5000/api/submissions/status/${s._id}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + token
                          },
                          body: JSON.stringify({
                            status: s.status === "Checked" ? "Pending" : "Checked"
                          })
                        });

                        loadSubmissions();

                      }}
                      style={{
                        padding: "6px 14px",
                        background: s.status === "Checked"
                          ? "#334155"
                          : "#22c55e",
                        border: "none",
                        borderRadius: "8px",
                        color: s.status === "Checked" ? "#ccc" : "#000",
                        fontSize: "13px",
                        cursor: "pointer"
                      }}
                    >
                      {s.status === "Checked" ? "Undo" : "Check"}
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

        ))

      )}

    </div>

  </DashboardLayout>

);

}

export default Submissions;