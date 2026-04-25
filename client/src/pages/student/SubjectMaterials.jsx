import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";

function SubjectMaterials() {

const { subject } = useParams();

const [materials, setMaterials] = useState([]);
const [title, setTitle] = useState("");
const [file, setFile] = useState(null);
const [message, setMessage] = useState("");

useEffect(() => {
fetchMaterials();
}, [subject]);

const fetchMaterials = async () => {
try {
const token = localStorage.getItem("token");

const res = await fetch(
`http://localhost:5000/api/materials/${subject}`,
{
headers:{ Authorization:"Bearer " + token }
}
);

// ✅ HANDLE TOKEN ERROR
if (res.status === 401 || res.status === 403) {
localStorage.clear();
window.location.href = "/";
return;
}

const data = await res.json();
setMaterials(Array.isArray(data) ? data : []);

} catch(err){
console.log(err);
}
};

const handleUpload = async (e) => {
e.preventDefault();

if(!title || !file){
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
method:"POST",
headers:{ Authorization:"Bearer " + token },
body: formData
}
);

// ✅ HANDLE TOKEN ERROR
if (res.status === 401 || res.status === 403) {
localStorage.clear();
window.location.href = "/";
return;
}

const data = await res.json();

if(res.ok){
setMessage("Uploaded successfully");
setTitle("");
setFile(null);
fetchMaterials();
}else{
setMessage(data.message || "Upload failed");
}

} catch(err){
setMessage("Server error");
}

};

return (

<DashboardLayout role="student" title={subject + " Materials"}>

<div className="section-box">

{/* HEADER */}
<div style={{ marginBottom: "20px" }}>
<h2 style={{ fontSize: "24px", fontWeight: "700" }}>
📘 {subject} Materials
</h2>
<p style={{ color: "#94a3b8", fontSize: "14px" }}>
Upload and access study materials
</p>
</div>

{/* UPLOAD CARD */}
<div style={{
background:"rgba(255,255,255,0.08)",
padding:"16px",
borderRadius:"12px",
marginBottom:"20px",
border:"1px solid rgba(255,255,255,0.15)"
}}>

<form onSubmit={handleUpload}>

<input
type="text"
placeholder="Enter file title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={{
width:"100%",
padding:"10px",
marginBottom:"10px",
borderRadius:"8px",
border:"1px solid rgba(255,255,255,0.2)",
background:"rgba(255,255,255,0.05)",
color:"white"
}}
/>

<div style={{ display:"flex", gap:"10px", alignItems:"center" }}>

<input
type="file"
accept="application/pdf"
onChange={(e)=>setFile(e.target.files[0])}
style={{ color:"white" }}
/>

<button type="submit" style={{
padding:"10px 14px",
borderRadius:"8px",
border:"none",
background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
color:"white",
fontWeight:"600",
cursor:"pointer"
}}>
Upload
</button>

</div>

</form>

{message && (
<p style={{ marginTop:"8px", fontSize:"13px", color:"#94a3b8" }}>
{message}
</p>
)}

</div>

{/* MATERIAL LIST */}

{materials.length === 0 ? (
<p style={{ color:"#94a3b8" }}>No materials yet</p>
) : (

<div style={{ display:"grid", gap:"12px" }}>

{materials.map((m)=>(
<div key={m._id} style={{
background:"rgba(255,255,255,0.08)",
padding:"12px",
borderRadius:"10px",
border:"1px solid rgba(255,255,255,0.1)",
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}>

<div>
<h3 style={{ margin:"0 0 4px 0", fontSize:"15px" }}>
📄 {m.title}
</h3>

<p style={{ fontSize:"12px", color:"#94a3b8" }}>
👤 {m.uploaderName} ({m.uploaderRole})
</p>
</div>

<a
href={`http://localhost:5000/uploads/${m.file}`}
target="_blank"
rel="noreferrer"
style={{
fontSize:"13px",
color:"#6366f1",
fontWeight:"600"
}}
>
Download →
</a>

</div>
))}

</div>
)}

</div>

</DashboardLayout>

);

}

export default SubjectMaterials;