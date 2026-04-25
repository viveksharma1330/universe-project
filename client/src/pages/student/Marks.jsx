import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell
} from "recharts";

function Marks() {

  const [marks, setMarks] = useState([]);
  const [taData, setTAData] = useState([]); // ✅ NEW

  useEffect(() => {
    fetchMarks();
    fetchTA(); // ✅ NEW
  }, []);

  const fetchMarks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/marks/student",
        {
          headers: { Authorization: "Bearer " + token }
        }
      );

      const data = await res.json();
      setMarks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ NEW TA FETCH
  const fetchTA = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/ta/student",
        {
          headers: { Authorization: "Bearer " + token }
        }
      );

      const data = await res.json();
      setTAData(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  const getGradePoint = (percentage) => {
    if (percentage >= 90) return 10;
    if (percentage >= 75) return 8;
    if (percentage >= 60) return 6;
    return 4;
  };

  const totalGPA =
    marks.reduce((acc, m) => {
      const total =
        (m.obtainedWritten || 0) +
        (m.obtainedPractical || 0) +
        (m.assignmentMarks || 0) +
        (m.attendanceMarks || 0);

      const totalMax =
        (m.totalWritten || 0) +
        (m.totalPractical || 0) +
        20;

      const percentage = totalMax ? (total / totalMax) * 100 : 0;

      return acc + getGradePoint(percentage);
    }, 0) / (marks.length || 1);

  const chartData = marks.map((m) => {
    const total =
      (m.obtainedWritten || 0) +
      (m.obtainedPractical || 0) +
      (m.assignmentMarks || 0) +
      (m.attendanceMarks || 0);

    const totalMax =
      (m.totalWritten || 0) +
      (m.totalPractical || 0) +
      20;

    return {
      subject: m.subject,
      percentage: totalMax
        ? Number(((total / totalMax) * 100).toFixed(1))
        : 0
    };
  });

  const weakSubjects = marks.filter((m) => {
    const total =
      (m.obtainedWritten || 0) +
      (m.obtainedPractical || 0) +
      (m.assignmentMarks || 0) +
      (m.attendanceMarks || 0);

    const totalMax =
      (m.totalWritten || 0) +
      (m.totalPractical || 0) +
      20;

    const percentage = totalMax ? (total / totalMax) * 100 : 0;

    return percentage < 60;
  });

  return (
    <DashboardLayout role="student" title="My Marks">

      <div className="table-section">

        <h2>Marks Overview</h2>
        <h3>Overall GPA: {totalGPA.toFixed(2)} / 10</h3>

        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Written</th>
              <th>Practical</th>
              <th>Assignment</th>
              <th>Attendance</th>
              <th>Total</th>
              <th>Percentage</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {marks.map((m) => {

              const written = m.obtainedWritten || 0;
              const practical = m.obtainedPractical || 0;
              const assignment = m.assignmentMarks || 0;
              const attendance = m.attendanceMarks || 0;

              const total =
                written + practical + assignment + attendance;

              const totalMax =
                (m.totalWritten || 0) +
                (m.totalPractical || 0) +
                20;

              const percentage = totalMax
                ? ((total / totalMax) * 100).toFixed(1)
                : 0;

              let grade = "C";
              if (percentage >= 90) grade = "A";
              else if (percentage >= 75) grade = "B";
              else if (percentage >= 60) grade = "C";
              else grade = "D";

              return (
                <tr key={m._id}>
                  <td>{m.subject}</td>
                  <td>{written} / {m.totalWritten || 0}</td>
                  <td>{practical} / {m.totalPractical || 0}</td>
                  <td>{assignment} / 10</td>
                  <td>{attendance} / 10</td>
                  <td><strong>{total}</strong></td>

                  <td style={{
                    color: percentage >= 75 ? "#22c55e" : "#ef4444",
                    fontWeight: "600"
                  }}>
                    {percentage}%
                  </td>

                  <td><strong>{grade}</strong></td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* 📊 GRAPH (UNCHANGED) */}
        <div
          style={{
            width: "100%",
            height: 380,
            marginTop: "40px",
            padding: "20px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            boxSizing: "border-box",
            overflow: "hidden"
          }}
        >
          <h3 style={{ marginBottom: "10px", fontWeight: "600", color: "#fff" }}>
            📊 Subject Performance
          </h3>

          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={chartData} barSize={40}>
              <CartesianGrid stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
              <XAxis dataKey="subject" tick={{ fill: "#fff" }} />
              <YAxis domain={[0, 100]} tick={{ fill: "#fff" }} />
              <Tooltip
  cursor={{ fill: "rgba(255,255,255,0.1)" }}
  contentStyle={{
    background: "rgba(0,0,0,0.6)",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    backdropFilter: "blur(6px)"
  }}
  labelStyle={{ color: "#fff" }}
  itemStyle={{ color: "#fff" }}
/>

              <Bar dataKey="percentage">
                {chartData.map((entry, index) => {
                  let color = "#22c55e";
                  if (entry.percentage < 60) color = "#ef4444";
                  else if (entry.percentage < 75) color = "#facc15";
                  return <Cell key={index} fill={color} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* 🧠 WEAK SUBJECTS */}
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ color: "red" }}>Weak Subjects</h3>

          {weakSubjects.length === 0 ? (
            <p>None 🎉</p>
          ) : (
            weakSubjects.map((s) => (
              <p key={s._id}>{s.subject}</p>
            ))
          )}
        </div>

        {/* ================= TA SECTION ================= */}
        <div style={{ marginTop: "40px" }}>
          <h2>📊 Term Assessment</h2>

          {taData.length === 0 ? (
            <p>No TA records found</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Subject</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {taData.map((t) => (
                  <tr key={t._id}>
                    <td>{t.testName}</td>
                    <td>{t.subject}</td>
                    <td>{t.obtainedMarks}/{t.maxMarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        
        

      </div>

    </DashboardLayout>
  );
}

export default Marks;