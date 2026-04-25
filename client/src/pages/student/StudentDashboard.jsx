import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function StudentDashboard() {

const [assignments,setAssignments] = useState([]);
const [submissions,setSubmissions] = useState([]); // ✅ NEW
const [teachers,setTeachers] = useState([]);
const [loading,setLoading] = useState(true);

useEffect(()=>{
fetchAssignments();
fetchTeachers();
fetchSubmissions(); // ✅ NEW
},[]);

/* LOAD ASSIGNMENTS */

const fetchAssignments = async()=>{
try{
const token = localStorage.getItem("token");

const response = await fetch(
"http://localhost:5000/api/assignments/all",
{
headers:{ Authorization:"Bearer "+token }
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

/* LOAD SUBMISSIONS */

const fetchSubmissions = async()=>{
try{
const token = localStorage.getItem("token");

const res = await fetch(
"http://localhost:5000/api/submissions/student",
{
headers:{ Authorization:"Bearer "+token }
}
);

const data = await res.json();
setSubmissions(Array.isArray(data)?data:[]);

}catch(err){
console.log(err);
}
};

/* LOAD TEACHERS */

const fetchTeachers = async()=>{
try{
const response = await fetch(
"http://localhost:5000/api/users/teachers"
);

const data = await response.json();
setTeachers(Array.isArray(data)?data:[]);

}catch(err){
console.log(err);
}
};

/* 🔥 CHECK STATUS */

const isSubmitted = (assignmentID) => {
return submissions.some(s => s.assignmentID._id === assignmentID);
};

return(

<DashboardLayout role="student" title="Student Dashboard">

{/* DASHBOARD CARDS */}

<div className="cards">

<div className="card">
Assignments: {assignments.length}
</div>

<div className="card">
Submitted: {submissions.length} ✅
</div>

</div>

{/* ASSIGNMENTS TABLE */}

<div className="table-section">

<h2>Assignments Overview</h2>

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
<th>Status</th> {/* ✅ NEW */}
<th>Question</th>
</tr>
</thead>

<tbody>

{assignments.map((a)=>(

<tr key={a._id}>

<td>{a.title}</td>

<td>{a.subjectCode}</td>

<td>{new Date(a.deadline).toLocaleDateString()}</td>

{/* ✅ STATUS COLUMN */}

<td>
{isSubmitted(a._id) ? (
<span style={{color:"#22c55e"}}>✅ Submitted</span>
) : (
<span style={{color:"#facc15"}}>⏳ Pending</span>
)}
</td>

<td>
{a.pdf ? (
<a
href={`http://localhost:5000/uploads/${a.pdf}`}
target="_blank"
rel="noreferrer"
style={{color:"#4da3ff",fontWeight:"600"}}
>
View PDF
</a>
) : (
"No File"
)}
</td>

</tr>

))}

</tbody>

</table>

)}

</div>

{/* TEACHERS SECTION */}

<div className="table-section">

<h2>Teacher Availability</h2>

{teachers.length === 0 ? (

<p>No teachers found.</p>

) : (

<table>

<thead>
<tr>
<th>Name</th>
<th>Teacher ID</th>
<th>Status</th>
<th>Cabin</th> 
</tr>
</thead>

<tbody>

{teachers.map((t)=>(

<tr key={t._id}>

<td>{t.name}</td>

<td>{t.uniqueID}</td>

<td>
{t.availability === "Available"
? "🟢 Available"
: "🔴 Busy"}
</td>

<td>
<span style={{
background:"#1e293b",
padding:"5px 10px",
borderRadius:"6px",
color:"#4da3ff",
fontWeight:"600"
}}>
{t.cabin || "N/A"}
</span>
</td>

</tr>

))}

</tbody>

</table>

)}

</div>

</DashboardLayout>

);

}

export default StudentDashboard;