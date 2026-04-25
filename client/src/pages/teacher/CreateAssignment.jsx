import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function CreateAssignment(){

const [title,setTitle] = useState("");
const [description,setDescription] = useState("");
const [deadline,setDeadline] = useState("");
const [subjectCode,setSubjectCode] = useState("");
const [className,setClassName] = useState("");   // ✅ NEW
const [pdf,setPdf] = useState(null);
const [message,setMessage] = useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

const formData = new FormData();

formData.append("title",title);
formData.append("description",description);
formData.append("deadline",deadline);
formData.append("subjectCode",subjectCode);
formData.append("className",className); // ✅ IMPORTANT

if(pdf){
formData.append("pdf",pdf);
}

try{

const token = localStorage.getItem("token");

const response = await fetch(
"http://localhost:5000/api/assignments/create",
{
method:"POST",
headers:{
Authorization:"Bearer "+token
},
body:formData
}
);

const data = await response.json();

if(response.ok){

setMessage("Assignment created successfully ✅");

setTitle("");
setDescription("");
setDeadline("");
setSubjectCode("");
setClassName("");   // ✅ RESET
setPdf(null);

}else{

setMessage(data.message || "Failed to create assignment");

}

}catch(err){

setMessage("Server error");

}

};

return(

<DashboardLayout role="teacher" title="Create Assignment">

<div className="section-box">

<h2>Create Assignment</h2>

<form className="form-grid" onSubmit={handleSubmit}>

<input
type="text"
placeholder="Assignment Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
required
/>

<input
type="text"
placeholder="Subject Code"
value={subjectCode}
onChange={(e)=>setSubjectCode(e.target.value)}
required
/>

{/* ✅ CLASS SELECTOR (NEW) */}

<select
value={className}
onChange={(e)=>setClassName(e.target.value)}
required
>
<option value="">Select Class</option>
<option value="TYCORE 1">TYCORE 1</option>
<option value="TYCORE 2">TYCORE 2</option>
<option value="TYCORE 3">TYCORE 3</option>
<option value="TYCORE 4">TYCORE 4</option>
<option value="TYCORE 5">TYCORE 5</option>
<option value="TYCORE 6">TYCORE 6</option>
</select>

<textarea
placeholder="Description"
rows="4"
value={description}
onChange={(e)=>setDescription(e.target.value)}
required
/>

<input
type="date"
value={deadline}
onChange={(e)=>setDeadline(e.target.value)}
required
/>

<input
type="file"
accept="application/pdf"
onChange={(e)=>setPdf(e.target.files[0])}
/>

<button type="submit">
Create Assignment
</button>

</form>

{message && <p style={{marginTop:"10px"}}>{message}</p>}

</div>

</DashboardLayout>

);

}

export default CreateAssignment;