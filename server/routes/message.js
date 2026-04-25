const express = require("express");
const router = express.Router();

const Message = require("../models/Message");
const { verifyToken } = require("../middleware/authMiddleware");

/* =========================
   SEND MESSAGE
========================= */

router.post("/send", verifyToken, async (req,res)=>{

try{

const senderID = req.user.id;
const { receiver, message } = req.body;

const newMessage = new Message({
senderID,
receiverID: receiver,
message
});

await newMessage.save();

res.json({message:"Message sent successfully"});

}catch(err){

res.status(500).json({error:err.message});

}

});


/* =========================
   GET INBOX (ALL RECEIVED)
========================= */

router.get("/inbox", verifyToken, async (req,res)=>{

try{

const userID = req.user.id;

const messages = await Message.find({
receiverID:userID
})
.populate("senderID","name uniqueID role")
.sort({createdAt:-1});

res.json(messages);

}catch(err){

res.status(500).json({error:err.message});

}

});


/* =========================
   GET CONVERSATION
   BETWEEN TWO USERS
========================= */

router.get("/conversation/:userID", verifyToken, async (req,res)=>{

try{

const loggedUser = req.user.id;
const otherUser = req.params.userID;

const messages = await Message.find({
$or:[
{ senderID: loggedUser, receiverID: otherUser },
{ senderID: otherUser, receiverID: loggedUser }
]
})
.sort({createdAt:1})
.populate("senderID","name uniqueID");

res.json(messages);

}catch(err){

res.status(500).json({error:err.message});

}

});

module.exports = router;