import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function TermAssessment() {

  const [form, setForm] = useState({
    studentUniqueID: "",
    subject: "",
    testName: "",
    maxMarks: "",
    obtainedMarks: ""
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

  const submitTA = async (e) => {
    e.preventDefault();

    // 🔥 VALIDATION
    if (Number(form.obtainedMarks) > Number(form.maxMarks)) {
      return setMsg("Marks cannot exceed total ❌");
    }

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/ta/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          ...form,
          maxMarks: Number(form.maxMarks),
          obtainedMarks: Number(form.obtainedMarks)
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("TA Marks added successfully 📊");

        setForm({
          studentUniqueID: "",
          subject: "",
          testName: "",
          maxMarks: "",
          obtainedMarks: ""
        });

      } else {
        setMsg(data.message || "Error");
      }

    } catch {
      setMsg("Server error");
    }
  };

  return (
    <DashboardLayout role="teacher" title="Term Assessment">

      <div className="section-box">

        <h2>Add Term Assessment</h2>

        <form className="form-grid" onSubmit={submitTA}>

          <input
            name="studentUniqueID"
            placeholder="Student ID"
            value={form.studentUniqueID}
            onChange={handleChange}
            required
          />

          <input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <input
            name="testName"
            placeholder="Test Name (Unit Test 1)"
            value={form.testName}
            onChange={handleChange}
            required
          />

          <input
            name="maxMarks"
            type="number"
            placeholder="Max Marks"
            value={form.maxMarks}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            name="obtainedMarks"
            type="number"
            placeholder="Obtained Marks"
            value={form.obtainedMarks}
            onChange={handleChange}
            min="0"
            required
          />

          <button>Add TA Marks</button>

        </form>

        {msg && <p style={{ marginTop: "10px" }}>{msg}</p>}

      </div>

    </DashboardLayout>
  );
}

export default TermAssessment;