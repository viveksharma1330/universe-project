import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Assignments(){

const [assignments,setAssignments] = useState([]);

useEffect(()=>{

const loadAssignments = async()=>{

try{

const token = localStorage.getItem("token");

const response = await fetch(
"http://localhost:5000/api/assignments/all",
{
headers:{
Authorization:"Bearer "+token
}
}
);

const data = await response.json();

console.log("Assignments from server:", data);

setAssignments(Array.isArray(data)?data:[]);

}catch(err){

console.log(err);

}

};

loadAssignments();

},[]);

return(

<DashboardLayout role="student" title="Assignments">

<div className="table-section">

<h2>All Assignments</h2>

<table>

<thead>
<tr>
<th>Title</th>
<th>Subject</th>
<th>Deadline</th>
<th>Question</th>
</tr>
</thead>

<tbody>

{assignments.map((a)=>(
<tr key={a._id}>

<td>{a.title}</td>

<td>{a.subjectCode}</td>

<td>{new Date(a.deadline).toLocaleDateString()}</td>

<td>

{a.pdf ? (

<a
href={`http://localhost:5000/uploads/${a.pdf}`}
target="_blank"
rel="noreferrer"
>

View PDF

</a>

):(

"No File"

)}

</td>

</tr>
))}

</tbody>

</table>

</div>

</DashboardLayout>

);

}

export default Assignments;