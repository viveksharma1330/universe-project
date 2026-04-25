import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function MarksUpload() {

  const [form, setForm] = useState({
    studentUniqueID: "",
    subject: "",
    totalWritten: "",
    obtainedWritten: "",
    totalPractical: "",
    obtainedPractical: "",
    assignmentMarks: "",
    attendanceMarks: ""
  });

  const [msg, setMsg] = useState("");

  useEffect(() => {
    const studentID = localStorage.getItem("markStudentID");
    const subject = localStorage.getItem("markSubject");

    if (studentID || subject) {
      setForm((prev) => ({
        ...prev,
        studentUniqueID: studentID || "",
        subject: subject || ""
      }));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    // 🔥 VALIDATION
    if (Number(form.obtainedWritten) > Number(form.totalWritten)) {
      return setMsg("Written marks cannot exceed total ❌");
    }

    if (Number(form.obtainedPractical) > Number(form.totalPractical)) {
      return setMsg("Practical marks cannot exceed total ❌");
    }

    if (
      Number(form.assignmentMarks) > 10 ||
      Number(form.attendanceMarks) > 10
    ) {
      return setMsg("Assignment & Attendance must be ≤ 10 ❌");
    }

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/marks/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          ...form,
          totalWritten: Number(form.totalWritten),
          obtainedWritten: Number(form.obtainedWritten),
          totalPractical: Number(form.totalPractical),
          obtainedPractical: Number(form.obtainedPractical),
          assignmentMarks: Number(form.assignmentMarks),
          attendanceMarks: Number(form.attendanceMarks)
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("Marks added successfully ✅");

        localStorage.removeItem("markStudentID");
        localStorage.removeItem("markSubject");

        setForm({
          studentUniqueID: "",
          subject: "",
          totalWritten: "",
          obtainedWritten: "",
          totalPractical: "",
          obtainedPractical: "",
          assignmentMarks: "",
          attendanceMarks: ""
        });

      } else {
        setMsg(data.message || "Error");
      }

    } catch {
      setMsg("Server error");
    }
  };

  return (
    <DashboardLayout role="teacher" title="Upload Marks">

      <div className="section-box">

        <h2>Add Student Marks</h2>

        <form className="form-grid" onSubmit={submit}>

          <input
            name="studentUniqueID"
            placeholder="Student ID"
            value={form.studentUniqueID}
            onChange={handleChange}
            required
            readOnly={!!localStorage.getItem("markStudentID")}
          />

          <input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
            readOnly={!!localStorage.getItem("markSubject")}
          />

          {/* WRITTEN */}
          <h3>Written Exam</h3>

          <input
            name="totalWritten"
            type="number"
            placeholder="Total Marks"
            value={form.totalWritten}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            name="obtainedWritten"
            type="number"
            placeholder="Marks Obtained"
            value={form.obtainedWritten}
            onChange={handleChange}
            min="0"
            required
          />

          {/* PRACTICAL */}
          <h3>Practical</h3>

          <input
            name="totalPractical"
            type="number"
            placeholder="Total Marks"
            value={form.totalPractical}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            name="obtainedPractical"
            type="number"
            placeholder="Marks Obtained"
            value={form.obtainedPractical}
            onChange={handleChange}
            min="0"
            required
          />

          {/* INTERNAL */}
          <h3>Internal</h3>

          <input
            name="assignmentMarks"
            type="number"
            placeholder="Assignment (0-10)"
            value={form.assignmentMarks}
            onChange={handleChange}
            min="0"
            max="10"
            required
          />

          <input
            name="attendanceMarks"
            type="number"
            placeholder="Attendance (0-10)"
            value={form.attendanceMarks}
            onChange={handleChange}
            min="0"
            max="10"
            required
          />

          <button>Add Marks</button>

        </form>

        {msg && <p style={{ marginTop: "10px" }}>{msg}</p>}

      </div>

    </DashboardLayout>
  );
}

export default MarksUpload;