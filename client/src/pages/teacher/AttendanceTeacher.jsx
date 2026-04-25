import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function AttendanceTeacher(){

const [studentUniqueID,setStudentUniqueID] = useState("");
const [subjectCode,setSubjectCode] = useState("");
const [month,setMonth] = useState("");
const [totalClasses,setTotalClasses] = useState("");
const [attendedClasses,setAttendedClasses] = useState("");
const [message,setMessage] = useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

try{

const token = localStorage.getItem("token");

const response = await fetch(
"http://localhost:5000/api/attendance/mark",
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:"Bearer "+token
},
body:JSON.stringify({
studentUniqueID,
subjectCode,
month,
totalClasses,
attendedClasses
})
}
);

const data = await response.json();

if(response.ok){

setMessage("Attendance updated successfully");

}else{

setMessage(data.message || "Error updating attendance");

}

}catch(err){

setMessage("Server error");

}

};

return(

<DashboardLayout role="teacher" title="Mark Attendance">

<div className="section-box">

<h2>Monthly Attendance</h2>

<form className="form-grid" onSubmit={handleSubmit}>

<input
type="text"
placeholder="Student Unique ID"
value={studentUniqueID}
onChange={(e)=>setStudentUniqueID(e.target.value)}
required
/>

<input
type="text"
placeholder="Subject Code (SPCC, PBL...)"
value={subjectCode}
onChange={(e)=>setSubjectCode(e.target.value)}
required
/>

<input
type="text"
placeholder="Month (January, February...)"
value={month}
onChange={(e)=>setMonth(e.target.value)}
required
/>

<input
type="number"
placeholder="Total Classes"
value={totalClasses}
onChange={(e)=>setTotalClasses(e.target.value)}
required
/>

<input
type="number"
placeholder="Classes Attended"
value={attendedClasses}
onChange={(e)=>setAttendedClasses(e.target.value)}
required
/>

<button type="submit">Update Attendance</button>

</form>

{message && <p>{message}</p>}

</div>

</DashboardLayout>

);

}

export default AttendanceTeacher;