const express = require("express");
const router = express.Router();

const User = require("../models/User");
const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

/* UPDATE TEACHER AVAILABILITY */

router.post("/status", verifyToken, verifyRole("Teacher"), async(req,res)=>{

try{

const { status } = req.body;

await User.findByIdAndUpdate(req.user.id,{
availability: status
});

res.json({message:"Status updated successfully"});

}catch(err){

res.status(500).json({error:err.message});

}

});

module.exports = router;