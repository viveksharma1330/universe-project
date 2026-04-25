const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");
const User = require("../models/User");

const { verifyToken, verifyRole } = require("../middleware/authMiddleware");


/* =========================
   TEACHER MARK ATTENDANCE
========================= */

router.post("/mark", verifyToken, verifyRole("Teacher"), async(req,res)=>{

try{

const { studentUniqueID, subjectCode, month, totalClasses, attendedClasses } = req.body;

/* check if student exists */

const student = await User.findOne({uniqueID: studentUniqueID});

if(!student){
return res.status(404).json({message:"Student not found"});
}

const record = new Attendance({

studentUniqueID,
subjectCode,
month,
totalClasses,
attendedClasses

});

await record.save();

res.json({message:"Attendance updated successfully"});

}catch(err){

res.status(500).json({error:err.message});

}

});


/* =========================
   STUDENT VIEW ATTENDANCE
========================= */

router.get("/student", verifyToken, verifyRole("Student"), async(req,res)=>{

try{

const student = await User.findById(req.user.id);

const attendance = await Attendance.find({
studentUniqueID: student.uniqueID
});

res.json(attendance);

}catch(err){

res.status(500).json({error:err.message});

}

});


module.exports = router;