import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {

const [assignments, setAssignments] = useState([]);
const [loading, setLoading] = useState(true);
const [status,setStatus] = useState("Busy");

const navigate = useNavigate();

useEffect(()=>{
  loadAssignments();
},[]);

const loadAssignments = async()=>{
  try{
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/assignments/teacher",
      {
        headers:{
          Authorization:"Bearer "+token
        }
      }
    );

    const data = await response.json();
    setAssignments(Array.isArray(data)?data:[]);

  }catch(err){
    console.log(err);
    setAssignments([]);
  }finally{
    setLoading(false);
  }
};

/* UPDATE TEACHER STATUS */

const updateStatus = async(newStatus)=>{
  try{
    const token = localStorage.getItem("token");

    await fetch(
      "http://localhost:5000/api/teacher/status",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:"Bearer "+token
        },
        body:JSON.stringify({status:newStatus})
      }
    );

    setStatus(newStatus);

  }catch(err){
    console.log(err);
  }
};

return(

<DashboardLayout role="teacher" title="Teacher Dashboard">

<div className="cards">

<div className="card">
Assignments Created: {assignments.length}
</div>

{/* 🔥 NEW TA CARD */}
<div 
  className="card" 
  style={{ cursor: "pointer" }}
  onClick={() => navigate("/teacher/ta")}
>
  <h3>Term Assessment</h3>
  <p>Add & Manage Test Marks</p>
</div>

<div className="card">

Teacher Status

<br/><br/>

<div style={{ display: "inline-block" }}>

  <div style={{ display: "flex", gap: "6px" }}>
    
    <button
      onClick={() => updateStatus("Available")}
      style={{
        padding: "5px 10px",
        borderRadius: "5px",
        border: "1px solid #0f9d58",
        background: "#fff",
        color: "#0f9d58",
        fontSize: "13px",
        cursor: "pointer",
        transition: "0.2s"
      }}
      onMouseOver={(e) => {
        e.target.style.background = "#0f9d58";
        e.target.style.color = "#fff";
      }}
      onMouseOut={(e) => {
        e.target.style.background = "#fff";
        e.target.style.color = "#0f9d58";
      }}
    >
      🟢 Available
    </button>

    <button
      onClick={() => updateStatus("Busy")}
      style={{
        padding: "5px 10px",
        borderRadius: "5px",
        border: "1px solid #d93025",
        background: "#fff",
        color: "#d93025",
        fontSize: "13px",
        cursor: "pointer",
        transition: "0.2s"
      }}
      onMouseOver={(e) => {
        e.target.style.background = "#d93025";
        e.target.style.color = "#fff";
      }}
      onMouseOut={(e) => {
        e.target.style.background = "#fff";
        e.target.style.color = "#d93025";
      }}
    >
      🔴 Busy
    </button>

  </div>

</div>

</div>

</div>

<div className="table-section">

<h2>Your Assignments</h2>

{loading ? (

<p>Loading assignments...</p>

) : assignments.length === 0 ? (

<p>No assignments found.</p>

) : (

<table>

<thead>
<tr>
<th>Title</th>
<th>Subject</th>
<th>Deadline</th>
</tr>
</thead>

<tbody>

{assignments.map((a)=>(
<tr key={a._id}>
<td>{a.title}</td>
<td>{a.subjectCode}</td>
<td>{new Date(a.deadline).toLocaleDateString()}</td>
</tr>
))}

</tbody>

</table>

)}

</div>

</DashboardLayout>

);

}

export default TeacherDashboard;