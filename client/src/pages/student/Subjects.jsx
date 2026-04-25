import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import "./Subjects.css";

function Subjects() {

const navigate = useNavigate();

const subjects = [
"SPCC",
"Deep Learning",
"Big Data",
"PBL",
"SPCC Lab",
"Deep Learning Lab",
"Big Data Lab",
"Azure",
"German",
"SCIL"
];

return (

<DashboardLayout role="student" title="My Subjects">

<div className="subjects-container">

{subjects.map((subject,index)=>(

<div
className="subject-card"
key={index}
onClick={() => navigate(`/subjects/${subject}`)}
style={{ cursor: "pointer" }}
>

<div className="subject-icon">📘</div>

<h3>{subject}</h3>

<p>Open Materials</p>

</div>

))}

</div>

</DashboardLayout>

);

}

export default Subjects;