const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* GET ALL TEACHERS */

router.get("/teachers", async (req,res)=>{

try{

const teachers = await User.find({role:"Teacher"})
.select("_id name uniqueID availability cabin");

res.json(teachers);

}catch(err){

res.status(500).json({error:err.message});

}

});

module.exports = router;