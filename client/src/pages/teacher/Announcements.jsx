import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Announcements() {

const [message, setMessage] = useState("");
const [target, setTarget] = useState("ALL");
const [status, setStatus] = useState("");
const [open, setOpen] = useState(false);

const options = [
"ALL",
"TYCORE 1",
"TYCORE 2",
"TYCORE 3",
"TYCORE 4",
"TYCORE 5",
"TYCORE 6"
];

const handleSend = async (e) => {
e.preventDefault();

if (!message) {
setStatus("Please enter message");
return;
}

try {
const token = localStorage.getItem("token");

const res = await fetch("http://localhost:5000/api/notifications", {
method: "POST",
headers: {
"Content-Type": "application/json",
Authorization: "Bearer " + token
},
body: JSON.stringify({
message,
targetType: target === "ALL" ? "all" : "class",
targetValue: target
})
});

const data = await res.json();

if (res.ok) {
setStatus("Announcement sent successfully");
setMessage("");
} else {
setStatus(data.message || "Failed");
}

} catch {
setStatus("Server error");
}
};

return (
<DashboardLayout role="teacher" title="Announcements">

<div style={{
padding: "40px"
}}>

<div style={{
maxWidth: "720px",
margin: "auto",
padding: "30px",
borderRadius: "18px",

// 🔥 CLEAN CARD (NOT FADED)
background: "#ffffff",

// 🔥 STRONG SHADOW (IMPORTANT)
boxShadow: "0 25px 60px rgba(0,0,0,0.15)",

border: "1px solid #e5e7eb"
}}>

{/* HEADER */}
<div style={{ marginBottom: "25px" }}>
<h2 style={{ 
fontSize: "24px", 
fontWeight: "600",
display:"flex",
alignItems:"center",
gap:"10px",
color:"#0f172a"
}}>
📢 Send Announcement
</h2>

<p style={{ color: "#64748b", fontSize:"14px", marginTop:"5px" }}>
Send announcements to classes instantly
</p>
</div>

<form onSubmit={handleSend}>

{/* TEXTAREA */}
<div style={{ marginBottom:"20px" }}>
<textarea
placeholder="Write your announcement..."
value={message}
onChange={(e)=>setMessage(e.target.value)}
style={{
width:"100%",
height:"150px",
padding:"16px",
borderRadius:"12px",
border:"1px solid #e5e7eb",
background:"#f9fafb",
color:"#0f172a",
fontSize:"15px",
outline:"none",
resize:"none",
transition:"0.2s"
}}
onFocus={(e)=>{
e.target.style.border="1px solid #6366f1";
e.target.style.background="#ffffff";
}}
onBlur={(e)=>{
e.target.style.border="1px solid #e5e7eb";
e.target.style.background="#f9fafb";
}}
/>

<div style={{
textAlign:"right",
fontSize:"12px",
color:"#94a3b8",
marginTop:"6px"
}}>
{message.length} characters
</div>
</div>

{/* DROPDOWN */}
<div style={{ position:"relative", marginBottom:"20px" }}>

<div
onClick={()=>setOpen(!open)}
style={{
padding:"14px",
borderRadius:"12px",
background:"#f9fafb",
border:"1px solid #e5e7eb",
cursor:"pointer",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
color:"#0f172a",
fontSize:"15px"
}}
>
<span>
{target === "ALL" ? "All Classes" : target}
</span>

<span style={{
transform: open ? "rotate(180deg)" : "rotate(0)",
transition:"0.25s"
}}>
▾
</span>
</div>

{open && (
<div style={{
position:"absolute",
top:"110%",
left:0,
right:0,
background:"#ffffff",
borderRadius:"12px",
border:"1px solid #e5e7eb",
maxHeight:"200px",
overflowY:"auto",
zIndex:20,
boxShadow:"0 15px 30px rgba(0,0,0,0.12)"
}}>
{options.map((opt) => (
<div
key={opt}
onClick={()=>{
setTarget(opt);
setOpen(false);
}}
style={{
padding:"12px 14px",
cursor:"pointer",
fontSize:"14px",
color:"#0f172a"
}}
onMouseEnter={(e)=>{
e.currentTarget.style.background="#eef2ff";
}}
onMouseLeave={(e)=>{
e.currentTarget.style.background="transparent";
}}
>
{opt === "ALL" ? "All Classes" : opt}
</div>
))}
</div>
)}

</div>

{/* BUTTON */}
<button
type="submit"
style={{
width:"100%",
padding:"15px",
borderRadius:"12px",
border:"none",
background:"linear-gradient(135deg,#6366f1,#7c3aed)",
color:"white",
fontWeight:"600",
fontSize:"15px",
cursor:"pointer",
boxShadow:"0 12px 30px rgba(99,102,241,0.4)",
transition:"0.25s"
}}
onMouseEnter={(e)=>{
e.currentTarget.style.transform="translateY(-2px)";
}}
onMouseLeave={(e)=>{
e.currentTarget.style.transform="translateY(0)";
}}
>
🚀 Send Announcement
</button>

</form>

{/* STATUS */}
{status && (
<p style={{
marginTop:"15px",
fontSize:"14px",
fontWeight:"500",
color: status.includes("success") ? "#16a34a" : "#dc2626"
}}>
{status}
</p>
)}

</div>

</div>

</DashboardLayout>
);
}

export default Announcements;