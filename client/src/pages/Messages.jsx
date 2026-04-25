import React, { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";

function Messages() {

const role = (localStorage.getItem("role") || "").toLowerCase();
const layoutRole = role === "teacher" ? "teacher" : "student";

const userID = localStorage.getItem("userID");

const [users,setUsers] = useState([]);
const [selectedUser,setSelectedUser] = useState(null);
const [messages,setMessages] = useState([]);
const [message,setMessage] = useState("");

/* Load teachers or students */

useEffect(()=>{

if(role === "student"){
fetch("http://localhost:5000/api/users/teachers")
.then(res=>res.json())
.then(data=>setUsers(data));
}else{
fetch("http://localhost:5000/api/users/students")
.then(res=>res.json())
.then(data=>setUsers(data));
}

},[]);


/* Load conversation */

const loadConversation = async(user)=>{

setSelectedUser(user);

const token = localStorage.getItem("token");

const res = await fetch(
`http://localhost:5000/api/messages/conversation/${user._id}`,
{
headers:{
Authorization:"Bearer "+token
}
}
);

const data = await res.json();

setMessages(data);

};


/* Send message */

const sendMessage = async()=>{

if(!message) return;

const token = localStorage.getItem("token");

await fetch(
"http://localhost:5000/api/messages/send",
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:"Bearer "+token
},
body:JSON.stringify({
receiver:selectedUser._id,
message
})
}
);

setMessage("");

loadConversation(selectedUser);

};

return (

<DashboardLayout role={layoutRole} title="Messages">

<div className="chat-container">

{/* USER LIST */}

<div className="chat-users">

<h3>{role === "student" ? "Teachers" : "Students"}</h3>

{users.map((u)=>(
<div
key={u._id}
className="chat-user"
onClick={()=>loadConversation(u)}
>
{u.name}
<br/>
<span>{u.uniqueID}</span>
</div>
))}

</div>


{/* CHAT WINDOW */}

<div className="chat-window">

{selectedUser ? (

<>

<div className="chat-header">

Chat with {selectedUser.name}

</div>


<div className="chat-messages">

{messages.map((m)=>{

const isMine = m.senderID._id === userID;

return(

<div
key={m._id}
className={isMine ? "msg mine" : "msg"}
>

{m.message}

</div>

);

})}

</div>


<div className="chat-input">

<input
type="text"
placeholder="Type message..."
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button onClick={sendMessage}>Send</button>

</div>

</>

) : (

<div className="chat-placeholder">

Select a user to start chatting

</div>

)}

</div>

</div>

</DashboardLayout>

);

}

export default Messages;