import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function SubmitAssignment() {

const [assignments, setAssignments] = useState([]);
const [submissions, setSubmissions] = useState([]);
const [assignmentID, setAssignmentID] = useState("");
const [file, setFile] = useState(null);
const [message, setMessage] = useState("");

useEffect(() => {
fetchAssignments();
fetchSubmissions();
}, []);

const fetchAssignments = async () => {
try {
const token = localStorage.getItem("token");

const res = await fetch(
"http://localhost:5000/api/assignments/all",
{
headers:{ Authorization:"Bearer " + token }
}
);

const data = await res.json();
setAssignments(Array.isArray(data) ? data : []);

} catch(err){
console.log(err);
}
};

const fetchSubmissions = async () => {
try {
const token = localStorage.getItem("token");

const res = await fetch(
"http://localhost:5000/api/submissions/student",
{
headers:{ Authorization:"Bearer " + token }
}
);

const data = await res.json();
setSubmissions(Array.isArray(data) ? data : []);

} catch(err){
console.log(err);
}
};

const handleSubmit = async (e) => {

e.preventDefault();

if(!file || !assignmentID){
setMessage("Please select assignment and upload file.");
return;
}

const formData = new FormData();
formData.append("assignmentID", assignmentID);
formData.append("file", file);

try{

const token = localStorage.getItem("token");

const response = await fetch(
"http://localhost:5000/api/submissions/submit",
{
method:"POST",
headers:{ Authorization:"Bearer " + token },
body: formData
}
);

const data = await response.json();

if(response.ok){
setMessage(data.message);
setFile(null);
setAssignmentID("");
fetchSubmissions();
}else{
setMessage(data.message || data.error);
}

}catch(err){
setMessage("Cannot connect to server.");
}

};

/* 🔥 FILTER OUT SUBMITTED ASSIGNMENTS */
const submittedIDs = submissions.map(s => s.assignmentID._id);

const filteredAssignments = assignments.filter(
a => !submittedIDs.includes(a._id)
);

return (

<DashboardLayout role="student" title="Submit Assignment">

<div className="section-box">

<h2>Submit Assignment</h2>

{/* 🔥 SUBMISSION HISTORY */}
{submissions.length > 0 && (
<div style={{
marginBottom:"20px",
padding:"15px",
background:"rgba(99,102,241,0.1)",
borderRadius:"10px"
}}>
<h3 style={{marginBottom:"10px"}}>Your Submissions</h3>

{submissions.map((s)=>(
<div key={s._id} style={{fontSize:"13px", marginBottom:"8px"}}>
📄 <strong>{s.assignmentID.title}</strong>  
<br/>
⏱ {new Date(s.submittedAt).toLocaleString()}  
<br/>
📌 Status: {s.status || "Pending"}
<hr style={{opacity:0.2}}/>
</div>
))}

</div>
)}

<form className="form-grid" onSubmit={handleSubmit}>

<select
value={assignmentID}
onChange={(e)=>setAssignmentID(e.target.value)}
required
>
<option value="">Select Assignment</option>

{filteredAssignments.map((a)=>(
<option key={a._id} value={a._id}>
{a.title} ({a.subjectCode})
</option>
))}

</select>

<input
type="file"
accept="application/pdf"
onChange={(e)=>setFile(e.target.files[0])}
required
/>

<button type="submit">
Submit Assignment
</button>

</form>

{filteredAssignments.length === 0 && (
<p style={{marginTop:"10px", color:"#94a3b8"}}>
All assignments submitted ✅
</p>
)}

{message && (
<p style={{marginTop:"12px", color:"#cbd5f5"}}>
{message}
</p>
)}

</div>

</DashboardLayout>

);

}

export default SubmitAssignment;