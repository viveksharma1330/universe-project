import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Timetable() {

const className = localStorage.getItem("className");

/* 🔥 TIME SLOTS */
const timeSlots = [
  "05:35 - 09:45",
  "09:45 - 10:45",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:30 - 14:30",
  "14:00 - 15:30"
];

/* 🔥 ADD TIME */
const addTime = (classes) => {
  return classes.map((c, i) => ({
    ...c,
    time: timeSlots[i] || ""
  }));
};

/* 🔥 TIMETABLE DATA */
const timetables = {

/* ---------- TYCORE 1 ---------- */
"TYCORE 1":[
{day:"Monday",classes:addTime([
{subject:"Remedial Lecture",type:"lecture"},
{subject:"PE-II (BI) – ARJ",type:"lecture"},
{subject:"SPCC – MMK",type:"lecture"},
{subject:"SCIL – Online",type:"online"},
{subject:"MOOC",type:"meeting"}])},

{day:"Tuesday",classes:addTime([
{subject:"Lab Batches (A/B/C)",type:"lab"},
{subject:"SPCC – S111",type:"lecture"},
{subject:"DLA – S111",type:"lecture"},
{subject:"SCIL – S111",type:"online"},
{subject:"Library",type:"meeting"},
{subject:"Remedial Lecture",type:"lecture"}])},

{day:"Wednesday",classes:addTime([
{subject:"PE-II (CIS/AGCPE/IBT)",type:"lecture"},
{subject:"SPCC – S111",type:"lecture"},
{subject:"PE-II (BI) – S111",type:"lecture"},
{subject:"SHD – S111",type:"lecture"},
{subject:"Mentor Meeting",type:"meeting"}])},

{day:"Thursday",classes:addTime([
{subject:"PE-II (BI) – S111",type:"lecture"},
{subject:"SPCC – S111",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"DLA – S111",type:"lecture"},
{subject:"Library",type:"meeting"}])},

{day:"Friday",classes:addTime([
{subject:"DLA – S111",type:"lecture"},
{subject:"PE-II (BI) – S111",type:"lecture"},
{subject:"PE-II (IAM/AGCPE/IBT)",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Doubt Solving",type:"meeting"}])},

{day:"Saturday",classes:addTime([
{subject:"Expert Session / Mini Project Review",type:"meeting"}])}
],

/* ---------- TYCORE 2 ---------- */
"TYCORE 2":[
{day:"Monday",classes:addTime([
{subject:"Remedial Lecture",type:"lecture"},
{subject:"DLA – SMD",type:"lecture"},
{subject:"SPCC – VKK",type:"lecture"},
{subject:"PE-II (BI) – MBW",type:"lecture"},
{subject:"SCIL – Online",type:"online"},
{subject:"MOOC",type:"meeting"}])},

{day:"Tuesday",classes:addTime([
{subject:"Lab Batches (SPCC/DLA/BLI)",type:"lab"},
{subject:"DLA – S520",type:"lecture"},
{subject:"SPCC – S520",type:"lecture"},
{subject:"SCIL – S520",type:"online"},
{subject:"SPCC – S520",type:"lecture"},
{subject:"Mentor Meeting",type:"meeting"}])},

{day:"Wednesday",classes:addTime([
{subject:"PE-III (CIS/AGCPE/IBT)",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"SHD – S520",type:"lecture"},
{subject:"Library",type:"meeting"}])},

{day:"Thursday",classes:addTime([
{subject:"DLA – S520",type:"lecture"},
{subject:"SPCC – S520",type:"lecture"},
{subject:"PE-II (BI) – MBW",type:"lecture"},
{subject:"Library",type:"meeting"},
{subject:"Remedial Lecture",type:"lecture"}])},

{day:"Friday",classes:addTime([
{subject:"PE-II (BI) – S520",type:"lecture"},
{subject:"DLA – S520",type:"lecture"},
{subject:"PE-III (NVC/AGCPE/IBT)",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Doubt Solving",type:"meeting"}])},

{day:"Saturday",classes:addTime([
{subject:"Expert Session / Mini Project Review",type:"meeting"}])}
],

/* ---------- TYCORE 3 ---------- */
"TYCORE 3":[
{day:"Monday",classes:addTime([
{subject:"Remedial Lecture",type:"lecture"},
{subject:"DLA – RKS",type:"lecture"},
{subject:"PE-II (CBA) – RS",type:"lecture"},
{subject:"SCIL – Online",type:"online"},
{subject:"MOOC",type:"meeting"}])},

{day:"Tuesday",classes:addTime([
{subject:"Lab Batches (DLAL/BDA/CBA)",type:"lab"},
{subject:"DLA – S120",type:"lecture"},
{subject:"PE-II (CBA) – S120",type:"lecture"},
{subject:"SPCC – SEP",type:"lecture"},
{subject:"SCIL – S120",type:"online"},
{subject:"Mentor Meeting",type:"meeting"}])},

{day:"Wednesday",classes:addTime([
{subject:"PE-III (IAM/AGCPE/IBT)",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"SHD – S120",type:"lecture"},
{subject:"Library",type:"meeting"}])},

{day:"Thursday",classes:addTime([
{subject:"PE-II (CBA) – S120",type:"lecture"},
{subject:"DLA – S120",type:"lecture"},
{subject:"SPCC – S120",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Remedial Lecture",type:"lecture"}])},

{day:"Friday",classes:addTime([
{subject:"DLA – S120",type:"lecture"},
{subject:"PE-II (CBA) – S120",type:"lecture"},
{subject:"PE-III",type:"lecture"},
{subject:"SPCC – S120",type:"lecture"},
{subject:"Library",type:"meeting"},
{subject:"Doubt Solving",type:"meeting"}])},

{day:"Saturday",classes:addTime([
{subject:"Expert Session / Mini Project Review",type:"meeting"}])}
],

/* ---------- TYCORE 4 ---------- */
"TYCORE 4":[
{day:"Monday",classes:addTime([
{subject:"Doubt Solving",type:"meeting"},
{subject:"PE-II (CBA) – VKH",type:"lecture"},
{subject:"SCIL – Online",type:"online"},
{subject:"Remedial Lecture",type:"lecture"},
{subject:"MOOC",type:"meeting"}])},

{day:"Tuesday",classes:addTime([
{subject:"Lab Batches (SPCC/DLAL/CBA)",type:"lab"},
{subject:"PE-II (CBA) – S218",type:"lecture"},
{subject:"DLA – S218",type:"lecture"},
{subject:"SPCC – S218",type:"lecture"},
{subject:"SCIL – S218",type:"online"},
{subject:"Mentor Meeting",type:"meeting"}])},

{day:"Wednesday",classes:addTime([
{subject:"PE-III",type:"lecture"},
{subject:"DLA – S218",type:"lecture"},
{subject:"PE-II (CBA)",type:"lecture"},
{subject:"SPCC – S218",type:"lecture"},
{subject:"Library",type:"meeting"}])},

{day:"Thursday",classes:addTime([
{subject:"SHD – S218",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"SPCC – S218",type:"lecture"},
{subject:"DLA – S218",type:"lecture"},
{subject:"Remedial Lecture",type:"lecture"}])},

{day:"Friday",classes:addTime([
{subject:"SPCC – S218",type:"lecture"},
{subject:"PE-II (CBA)",type:"lecture"},
{subject:"PE-III",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Doubt Solving",type:"meeting"}])},

{day:"Saturday",classes:addTime([
{subject:"Expert Session / Mini Project Review",type:"meeting"}])}
],

/* ---------- TYCORE 5 ---------- */
"TYCORE 5":[
{day:"Monday",classes:addTime([
{subject:"Remedial Lecture",type:"lecture"},
{subject:"PE-II (CBA) – TM",type:"lecture"},
{subject:"SCIL – Online",type:"online"},
{subject:"DLA – SMD",type:"lecture"},
{subject:"SPCC – ADC",type:"lecture"},
{subject:"MOOC",type:"meeting"}])},

{day:"Tuesday",classes:addTime([
{subject:"Library",type:"meeting"},
{subject:"SPCC – S403",type:"lecture"},
{subject:"PE-II (CBA)",type:"lecture"},
{subject:"DLA – S403",type:"lecture"},
{subject:"Mentor Meeting",type:"meeting"}])},

{day:"Wednesday",classes:addTime([
{subject:"PE-III",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"SCIL – S403",type:"online"},
{subject:"DLA – S403",type:"lecture"},
{subject:"Library",type:"meeting"}])},

{day:"Thursday",classes:addTime([
{subject:"SHD – S403",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"DLA – S403",type:"lecture"},
{subject:"PE-II (CBA)",type:"lecture"},
{subject:"Remedial Lecture",type:"lecture"}])},

{day:"Friday",classes:addTime([
{subject:"PE-II (CBA)",type:"lecture"},
{subject:"SPCC – S403",type:"lecture"},
{subject:"PE-III",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Doubt Solving",type:"meeting"}])},

{day:"Saturday",classes:addTime([
{subject:"Expert Session / Mini Project Review",type:"meeting"}])}
],

/* ---------- TYCORE 6 ---------- */
"TYCORE 6":[
{day:"Monday",classes:addTime([
{subject:"Remedial Lecture",type:"lecture"},
{subject:"SCIL – Online",type:"online"},
{subject:"SPCC – RER",type:"lecture"},
{subject:"Doubt Solving",type:"meeting"},
{subject:"MOOC",type:"meeting"}])},

{day:"Tuesday",classes:addTime([
{subject:"PE-II (BDA) – S410",type:"lecture"},
{subject:"SPCC – S410",type:"lecture"},
{subject:"DLA – S410",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Mentor Meeting",type:"meeting"}])},

{day:"Wednesday",classes:addTime([
{subject:"PE-III",type:"lecture"},
{subject:"PE-II (BDA)",type:"lecture"},
{subject:"DLA – S410",type:"lecture"},
{subject:"SCIL – S410",type:"online"},
{subject:"SPCC – S410",type:"lecture"},
{subject:"Library",type:"meeting"}])},

{day:"Thursday",classes:addTime([
{subject:"SHD – S410",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"DLA – S410",type:"lecture"},
{subject:"PE-II (BDA)",type:"lecture"},
{subject:"Remedial Lecture",type:"lecture"}])},

{day:"Friday",classes:addTime([
{subject:"DLA – S410",type:"lecture"},
{subject:"SPCC – S410",type:"lecture"},
{subject:"PE-III",type:"lecture"},
{subject:"Lab Batches",type:"lab"},
{subject:"Doubt Solving",type:"meeting"}])},

{day:"Saturday",classes:addTime([
{subject:"Expert Session / Mini Project Review",type:"meeting"}])}
]

};

const timetable = timetables[className] || [];
const [tick,setTick]=useState(0);

useEffect(()=>{
const interval=setInterval(()=>setTick(t=>t+1),60000);
return()=>clearInterval(interval);
},[]);

const today=new Date().toLocaleDateString("en-US",{weekday:"long"});

const getMinutes=(t)=>{
const [h,m]=t.split(":").map(Number);
return h*60+m;
};

const isLive=(range)=>{
if(!range)return false;
const [s,e]=range.split(" - ");
const now=new Date();
const cur=now.getHours()*60+now.getMinutes();
return cur>=getMinutes(s)&&cur<=getMinutes(e);
};

const getNextClass=(dayData)=>{
const now=new Date();
const cur=now.getHours()*60+now.getMinutes();

for(let cls of dayData.classes){
if(!cls.time)continue;
const [start]=cls.time.split(" - ");
const startMin=getMinutes(start);
if(startMin>cur){
return{...cls,diff:startMin-cur};
}
}
return null;
};

const todayData=timetable.find(d=>d.day===today);
const nextClass=todayData?getNextClass(todayData):null;

const getColor=(type)=>{
switch(type){
case "lecture":return "rgba(59,130,246,0.3)";
case "lab":return "rgba(234,179,8,0.35)";
case "online":return "rgba(34,197,94,0.35)";
case "meeting":return "rgba(168,85,247,0.35)";
default:return "rgba(255,255,255,0.15)";
}
};

return(
<DashboardLayout role="student" title="Timetable">

<div className="section-box">

<h2>{className} Timetable</h2>

{nextClass && (
<div style={{
marginTop:"10px",
padding:"12px",
borderRadius:"10px",
background:"rgba(34,197,94,0.2)",
border:"1px solid rgba(34,197,94,0.4)"
}}>
⏳ Next Class: <strong>{nextClass.subject}</strong><br/>
Starts at: {nextClass.time}<br/>
In: <strong>{nextClass.diff} min</strong>
</div>
)}

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",
gap:"20px",
marginTop:"20px"
}}>

{timetable.map(day=>(
<div key={day.day} style={{
background:day.day===today?"rgba(59,130,246,0.25)":"rgba(255,255,255,0.12)",
backdropFilter:"blur(20px)",
borderRadius:"16px",
padding:"20px",
border:"1px solid rgba(255,255,255,0.2)"
}}>

<h3>{day.day}</h3>

{day.classes.map((c,i)=>(
<div key={i} style={{
marginBottom:"10px",
padding:"10px",
borderRadius:"10px",
background:(day.day===today&&isLive(c.time))?"rgba(34,197,94,0.5)":getColor(c.type)
}}>
<strong>{c.time}</strong>
<div>{c.subject}</div>

{(day.day===today&&isLive(c.time))&&(
<div style={{fontSize:"11px",color:"#22c55e"}}>
🔴 LIVE NOW
</div>
)}

</div>
))}

</div>
))}

</div>

</div>

</DashboardLayout>
);

}

export default Timetable;