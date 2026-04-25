import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Faculty() {

const [search, setSearch] = useState("");
const [teachers, setTeachers] = useState([]);

useEffect(() => {
fetchTeachers();
}, []);

const fetchTeachers = async () => {
try {
const res = await fetch("http://localhost:5000/api/users/teachers");
const data = await res.json();
setTeachers(Array.isArray(data) ? data : []);
} catch (err) {
console.log(err);
}
};

const filteredTeachers = teachers.filter((t) =>
t.name.toLowerCase().includes(search.toLowerCase())
);

return (
<DashboardLayout role="student" title="Faculty">

<div className="section-box" style={{
maxWidth: "1100px",
margin: "0 auto",
padding: "30px"
}}>

{/* HEADER */}
<div style={{ marginBottom: "30px" }}>
<h2 style={{ fontSize: "28px", fontWeight: "700" }}>
Faculty Directory
</h2>
<p style={{ color: "#94a3b8", fontSize: "14px" }}>
Connect with your faculty members
</p>
</div>

{/* SEARCH */}
<input
type="text"
placeholder="Search faculty..."
value={search}
onChange={(e) => setSearch(e.target.value)}
style={{
width: "100%",
maxWidth: "500px",
padding: "14px 18px",
borderRadius: "14px",
border: "1px solid rgba(255,255,255,0.2)",
background: "rgba(255,255,255,0.08)",
color: "white",
marginBottom: "30px",
fontSize: "14px",
boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
}}
/>

{/* GRID */}
<div style={{
display: "grid",
gridTemplateColumns: "repeat(auto-fit, minmax(280px, 320px))",
justifyContent: "start",
gap: "25px"
}}>

{filteredTeachers.map((t) => (

<div key={t._id} style={{
background: "linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.05))",
padding: "22px",
borderRadius: "18px",
border: "1px solid rgba(255,255,255,0.15)",
boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
transition: "all 0.35s ease",
cursor: "pointer",
position: "relative",
overflow: "hidden"
}}
onMouseEnter={(e)=>{
e.currentTarget.style.transform="translateY(-8px)";
}}
onMouseLeave={(e)=>{
e.currentTarget.style.transform="translateY(0)";
}}
>

{/* LEFT ACCENT */}
<div style={{
position:"absolute",
left:0,
top:0,
bottom:0,
width:"4px",
background:"linear-gradient(to bottom,#6366f1,#8b5cf6)"
}}></div>

{/* STATUS */}
<div style={{
position:"absolute",
top:"15px",
right:"15px",
display:"flex",
alignItems:"center",
gap:"6px"
}}>
<div style={{
width:"10px",
height:"10px",
borderRadius:"50%",
background: t.availability === "Available" ? "#22c55e" : "#ef4444"
}}></div>

<span style={{fontSize:"12px", color:"#cbd5f5"}}>
{t.availability}
</span>
</div>

{/* AVATAR */}
<div style={{
width:"45px",
height:"45px",
borderRadius:"50%",
background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
display:"flex",
alignItems:"center",
justifyContent:"center",
fontWeight:"600",
marginBottom:"12px"
}}>
{t.name.charAt(0)}
</div>

{/* NAME */}
<h3 style={{ marginBottom:"6px", fontSize:"18px" }}>
{t.name}
</h3>

{/* ID BADGE */}
<div style={{
display:"inline-block",
padding:"4px 10px",
borderRadius:"20px",
background:"rgba(99,102,241,0.25)",
fontSize:"12px",
marginBottom:"12px"
}}>
{t.uniqueID}
</div>

{/* DETAILS */}
<div style={{
fontSize:"14px",
color:"#e2e8f0",
lineHeight:"1.6"
}}>
<div><strong>Cabin:</strong> {t.cabin || "Not Assigned"}</div>
</div>

</div>

))}

</div>

</div>

</DashboardLayout>
);

}

export default Faculty;