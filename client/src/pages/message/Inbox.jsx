import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Inbox(){

const [messages,setMessages] = useState([]);

useEffect(()=>{

fetchMessages();

},[]);

const fetchMessages = async()=>{

try{

const token = localStorage.getItem("token");

const res = await fetch(
"http://localhost:5000/api/messages/inbox",
{
headers:{
Authorization:"Bearer "+token
}
}
);

const data = await res.json();

setMessages(data);

}catch(err){
console.log(err);
}

};

return(

<DashboardLayout role="teacher" title="Inbox">

<div className="table-section">

<h2>Received Messages</h2>

<table>

<thead>
<tr>
<th>From</th>
<th>Unique ID</th>
<th>Message</th>
<th>Date</th>
</tr>
</thead>

<tbody>

{messages.map((m)=>(
<tr key={m._id}>

<td>{m.senderID.name}</td>

<td>{m.senderID.uniqueID}</td>

<td>{m.message}</td>

<td>{new Date(m.createdAt).toLocaleString()}</td>

</tr>
))}

</tbody>

</table>

</div>

</DashboardLayout>

);

}

export default Inbox;