import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Attendance(){

const [attendance,setAttendance] = useState([]);

useEffect(()=>{
loadAttendance();
},[]);

const loadAttendance = async()=>{

try{

const token = localStorage.getItem("token");

const res = await fetch(
"http://localhost:5000/api/attendance/student",
{
headers:{
Authorization:"Bearer "+token
}
}
);

const data = await res.json();

setAttendance(Array.isArray(data)?data:[]);

}catch(err){

console.log(err);

}

};

const totalClasses = attendance.reduce((sum,a)=>sum + a.totalClasses,0);
const totalAttended = attendance.reduce((sum,a)=>sum + a.attendedClasses,0);

const overall = totalClasses ? ((totalAttended/totalClasses)*100).toFixed(1) : 0;

return(

<DashboardLayout role="student" title="Attendance Overview">

<div className="cards">

<div className="card">
Total Classes<br/>
<strong>{totalClasses}</strong>
</div>

<div className="card">
Classes Attended<br/>
<strong>{totalAttended}</strong>
</div>

<div className="card">
Overall Attendance<br/>
<strong>{overall}%</strong>
</div>

</div>

<div className="table-section">

<h2>Monthly Attendance</h2>

<table>

<thead>
<tr>
<th>Subject</th>
<th>Month</th>
<th>Total</th>
<th>Attended</th>
<th>%</th>
</tr>
</thead>

<tbody>

{attendance.map((a,index)=>{

const percent = ((a.attendedClasses/a.totalClasses)*100).toFixed(1);

return(

<tr key={index}>

<td>{a.subjectCode}</td>
<td>{a.month}</td>
<td>{a.totalClasses}</td>
<td>{a.attendedClasses}</td>

<td style={{
color: percent>=75 ? "#22c55e" : "#ef4444",
fontWeight:"600"
}}>
{percent}%
</td>

</tr>

);

})}

</tbody>

</table>

</div>

</DashboardLayout>

);

}

export default Attendance;