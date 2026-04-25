import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function MySubjects() {

const [subject, setSubject] = useState("");
const [title, setTitle] = useState("");
const [file, setFile] = useState(null);
const [message, setMessage] = useState("");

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

const handleUpload = async (e) => {
e.preventDefault();

if (!subject || !title || !file) {
setMessage("All fields required");
return;
}

const formData = new FormData();
formData.append("subject", subject);
formData.append("title", title);
formData.append("file", file);

try {

const token = localStorage.getItem("token");

const res = await fetch(
"http://localhost:5000/api/materials/upload",
{
method: "POST",
headers: {
Authorization: "Bearer " + token
},
body: formData
}
);

const data = await res.json();

if (res.ok) {
setMessage("Uploaded successfully");
setSubject("");
setTitle("");
setFile(null);
} else {
setMessage(data.message || "Upload failed");
}

} catch {
setMessage("Server error");
}
};

return (
<DashboardLayout role="teacher" title="My Subjects">

<div className="section-box">

<h2>Upload Study Material</h2>

<form onSubmit={handleUpload} className="form-grid">

{/* SUBJECT SELECT */}
<select
value={subject}
onChange={(e)=>setSubject(e.target.value)}
required
>
<option value="">Select Subject</option>

{subjects.map((s,index)=>(
<option key={index} value={s}>{s}</option>
))}

</select>

{/* TITLE */}
<input
type="text"
placeholder="Enter title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
required
/>

{/* FILE */}
<input
type="file"
accept="application/pdf"
onChange={(e)=>setFile(e.target.files[0])}
required
/>

<button type="submit">
Upload PDF
</button>

</form>

{message && <p style={{marginTop:"10px"}}>{message}</p>}

</div>

</DashboardLayout>
);

}

export default MySubjects;