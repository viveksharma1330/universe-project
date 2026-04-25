import React,{useEffect,useState} from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Teachers(){

const [teachers,setTeachers] = useState([]);


useEffect(()=>{

loadTeachers();

},[]);

const loadTeachers = async()=>{

try{

const res = await fetch("http://localhost:5000/api/users/teachers");

const data = await res.json();

setTeachers(data);

}catch(err){

console.log(err);

}

};

return(

<DashboardLayout role="student" title="Teachers">

<div className="table-section">

<h2>Teacher Availability</h2>

<table>

<thead>
  <tr>
    <th style="text-align: left;">Name</th>
    <th style="text-align: left;">Teacher ID</th>
    <th style="text-align: left;">Status</th>
  </tr>
</thead>

<tbody>

{teachers.map((t)=>(
<tr key={t._id}>

<td>{t.name}</td>

<td>{t.uniqueID}</td>

<td>

{t.availability==="Available"
? "🟢 Available"
: "🔴 Busy"}

</td>

</tr>
))}

</tbody>

</table>

</div>

</DashboardLayout>

);

}

export default Teachers;